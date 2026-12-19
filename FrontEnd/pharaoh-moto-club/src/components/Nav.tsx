import styled from "styled-components";
import { colors } from "../styles/colors";
import { fonts } from "../styles/fonts";
import { sizes } from "../styles/sizes";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsisVertical, faLessThan } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router";
import mainApiClient from "../api/config/mainAxiosInstance";
import { useState } from "react";

export interface NavComponent{
  title: string;
}

export function Nav({title}: NavComponent) {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  async function logOut(){
    try{
      var response = await mainApiClient.post('members/logout');
      if(response.status == 204){
        navigate('/');
      }
    }catch(error){
      console.log(error);
    }
  }

  return (
    <>
      <MyNav>
        <DivLessThan >
          <LessThanContainer  onClick={() => navigate(-1)}>
            <LessThan icon={faLessThan} ></LessThan>
          </LessThanContainer>
          <DivTitle>
            <Title>{title}</Title>
          </DivTitle>
        </DivLessThan>
        <MenuContainer>
          <MenuToggle
            aria-label="Abrir menu"
            aria-expanded={isMenuOpen}
            aria-haspopup="menu"
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
          >
            <FontAwesomeIcon icon={faEllipsisVertical} />
          </MenuToggle>
          {isMenuOpen && (
            <Menu role="menu">
              <MenuOption role="menuitem" onClick={() => {
                setIsMenuOpen(false);
                navigate("/change-password");
              }}>
                Alterar senha
              </MenuOption>
              <MenuOption role="menuitem" onClick={() => logOut()}>
                Sair
              </MenuOption>
            </Menu>
          )}
        </MenuContainer>
      </MyNav>
    </>
  );
}

const MyNav = styled.nav`
  align-items: center;
  background-color: ${colors.navFooterBackground};
  display: flex;
  height: 5rem;
  justify-content: space-between;
  position: relative;
  width: 100%;
`;

const LessThanContainer = styled.div`
  z-index: 2;
  position: absolute;
`

const DivLessThan = styled.div`
  align-items: center;
  display: flex;
  height: 100%;
  width: 100%;
  z-index: 1;
`;



const LessThan = styled(FontAwesomeIcon)`
  color: ${colors.label};
  font-size: 1.5rem;
  padding-left: 2rem;
  pointer-events: none;
`;

const MenuContainer = styled.div`
  margin-left: auto;
  padding-right: 2rem;
  position: relative;
  z-index: 2;
`;

const MenuToggle = styled.button`
  background: transparent;
  border: 0;
  color: ${colors.label};
  cursor: pointer;
  font-size: 1.5rem;
  padding: 0.5rem;
`;

const Menu = styled.div`
  background-color: ${colors.navFooterBackground};
  box-shadow: 0 0.25rem 0.75rem rgba(0, 0, 0, 0.25);
  min-width: 10rem;
  position: absolute;
  right: 2rem;
  top: calc(100% + 0.5rem);
`;

const MenuOption = styled.button`
  background: transparent;
  border: 0;
  color: ${colors.label};
  cursor: pointer;
  font-family: ${fonts.citiesFont};
  font-weight: 700;
  padding: 0.75rem 1rem;
  text-align: left;
  width: 100%;

  &:hover, &:focus-visible {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

const DivTitle = styled.div`
  align-items: center;
  display: flex;
  height: 100%;
  justify-content: center;
  position: absolute;
  width: 100%;
  z-index: 1;
`;

const Title = styled.h1`
  color: ${colors.label};
  font-family: ${fonts.labelFont};
  font-size: ${sizes.navTitle};
`;
