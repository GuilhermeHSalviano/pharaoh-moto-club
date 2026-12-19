import { useState } from "react";
import { useNavigate } from "react-router";
import styled from "styled-components";
import { MyInput } from "../components/Input";
import { changePassword as requestPasswordChange } from "../api/config/services/changePasswordService";
import { MainButton } from "../components/MainButton";
import { MainBackgroundDiv } from "../components/MainBackgroundDiv";
import MainCentralCard from "../components/MainCentralCard";
import { MainSection } from "../components/MainSection";
import { MyFooter } from "../components/MyFooter";
import { Nav } from "../components/Nav";
import { colors } from "../styles/colors";
import { fonts } from "../styles/fonts";

export default function ChangePassword() {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  async function savePassword() {
    if (newPassword !== confirmPassword) {
      alert("A nova senha e a confirmação não correspondem.");
      return;
    }

    try {
      await requestPasswordChange(currentPassword, newPassword);
      alert("Senha alterada com sucesso.");
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Não foi possível alterar a senha.");
    }
  }

  return (
    <MainBackgroundDiv>
      <Nav title="Alterar senha" />
      <MainSection>
        <MainCentralCard>
          <PasswordForm>
            <Field>
              <Label htmlFor="current-password">Senha atual</Label>
              <MyInput
                id="current-password"
                name="currentPassword"
                type="password"
                placeholder="Senha atual"
                width="100%"
                value={currentPassword}
                setValue={setCurrentPassword}
              />
            </Field>
            <Field>
              <Label htmlFor="new-password">Nova senha</Label>
              <MyInput
                id="new-password"
                name="newPassword"
                type="password"
                placeholder="Nova senha"
                width="100%"
                value={newPassword}
                setValue={setNewPassword}
              />
            </Field>
            <Field>
              <Label htmlFor="confirm-password">Confirmar nova senha</Label>
              <MyInput
                id="confirm-password"
                name="confirmPassword"
                type="password"
                placeholder="Confirmar nova senha"
                width="100%"
                value={confirmPassword}
                setValue={setConfirmPassword}
              />
            </Field>
          </PasswordForm>
        </MainCentralCard>
        <SaveButtonContainer>
          <MainButton title="Salvar" doOnClick={savePassword} />
        </SaveButtonContainer>
      </MainSection>
      <MyFooter />
    </MainBackgroundDiv>
  );
}

const PasswordForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem 2rem;
`;

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  color: ${colors.titleInDarkBackground};
  font-family: ${fonts.labelFont};
  font-size: 1.2rem;
`;

const SaveButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  margin: 1rem 0 2rem;
`;
