import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Params } from "react-router";
import { useQuery } from "@tanstack/react-query";
import styled from "styled-components";
import { getCitiesFromIbgeById, getStatesFromIbge } from "../api/config/services/ibgeService";
import { editEvent, getEventyById, getTypesOfEvent } from "../api/config/services/eventService";
import { ClaimsContext } from "../components/ClaimsContext";
import { MainButton } from "../components/MainButton";
import { MyInput } from "../components/Input";
import MainCentralCard from "../components/MainCentralCard";
import { MainBackgroundDiv } from "../components/MainBackgroundDiv";
import { MainSection } from "../components/MainSection";
import { MyFooter } from "../components/MyFooter";
import { Nav } from "../components/Nav";
import { CreateAndEditEventStyles } from "../styles/styles";
import { colors } from "../styles/colors";
import { fonts } from "../styles/fonts";
import { genericInput } from "../styles/sizes";
import type { CityFromIbge, NewEvent, TypeOfEvent } from "../types/globalTypes";
import Loading from "../components/Loading";
import { toDateTimeLocal } from "../utilFunctions";

type EventDetails = {
  event: NewEvent & { eventId: number };
};

export default function EditEvent() {
  const { eventId } = useParams();
  const claims = useContext(ClaimsContext);
  const navigate = useNavigate();
  const [titleInput, setTitleInput] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [cityInput, setCityInput] = useState("");
  const [cityId, setCityId] = useState<number>();
  const [isCityOptionsVisible, setIsCityOptionsVisible] = useState(false);
  const [dateTimeInput, setDateTimeInput] = useState("");
  const [eventDescriptionInput, setEventDescriptionInput] = useState("");
  const [typeOfEventId, setTypeOfEventId] = useState(1);

  const { data: eventData, isLoading } = useQuery<EventDetails>({
    queryKey: ["eventData", eventId],
    queryFn: () => getEventyById({ eventId } as Readonly<Params<string>>) as Promise<EventDetails>,
    enabled: !!eventId,
  });
  const event = eventData?.event;

  useEffect(() => {
    if (!event) return;
    setTitleInput(event.title);
    setSelectedState(event.state);
    setCityInput(event.city);
    setCityId(event.cityId);
    setDateTimeInput(toDateTimeLocal(event.beginningOfEvent));
    setEventDescriptionInput(event.description);
    setTypeOfEventId(event.typeOfEventId);
  }, [event]);

  const { data: statesFromIbge } = useQuery({
    queryKey: ["statesFromIbge"],
    queryFn: getStatesFromIbge,
  });
  const state = statesFromIbge?.find((item) => item.sigla === selectedState);
  const { data: citiesFromIbge } = useQuery({
    queryKey: ["citiesFromIbge", selectedState],
    queryFn: () => getCitiesFromIbgeById(String(state!.id)),
    enabled: !!state,
  });
  const { data: typesOfEvent } = useQuery({
    queryKey: ["typesOfEvent"],
    queryFn: getTypesOfEvent,
  });

  const filteredCities = citiesFromIbge?.filter((city: CityFromIbge) =>
    city.nome.toLowerCase().includes(cityInput.toLowerCase()),
  );

  async function saveChanges() {
    if (!eventId || !event || !claims) return;
    const requiredFields = [
      [titleInput, "Preencha o tí­tulo do evento"],
      [cityInput, "Selecione uma cidade"],
      [dateTimeInput, "Selecione uma data e horário"],
      [eventDescriptionInput, "Informe a descrição do evento"],
    ];
    const missingField = requiredFields.find(([value]) => !value);
    if (missingField) {
      alert(missingField[1]);
      return;
    }
    if (!cityId) {
      alert("Selecione uma cidade da lista.");
      return;
    }

    const updatedEvent: NewEvent = {
      title: titleInput,
      state: selectedState,
      stateId: Number(state?.id ?? event.stateId),
      city: cityInput,
      cityId,
      beginningOfEvent: new Date(dateTimeInput),
      description: eventDescriptionInput,
      authorId: Number(claims.memberId),
      authorName: String(claims.name),
      typeOfEventId,
    };
    await editEvent(eventId, Number(claims.memberId), updatedEvent);
    alert("Evento atualizado com sucesso!");
    navigate(`/event/${eventId}`);
  }

  return (
    <MainBackgroundDiv>
      <Nav title="Editar evento" />
      <MainSection>
        {isLoading ? <Loading /> : !event ? <Unavailable>Evento nÃ£o encontrado.</Unavailable> : (
          <>
            <MainCentralCard>
              <TitleInputContainer>
                <Title>Tí­tulo</Title>
                <MyInput width="100%" setValue={setTitleInput} type="text" name="titleInput" placeholder="Nome do evento" id="title" value={titleInput} />
              </TitleInputContainer>
              <GeneralHorizontalContainer>
                <StateInputContainer>
                  <StateAndCity>Estado</StateAndCity>
                  <Select value={selectedState} onChange={(change) => {
                    setSelectedState(change.target.value);
                    setCityInput("");
                    setCityId(undefined);
                    setIsCityOptionsVisible(false);
                  }}>
                    {statesFromIbge?.map((item) => <Option value={item.sigla} key={item.id}>{item.sigla}</Option>)}
                  </Select>
                </StateInputContainer>
                <CityInputAndSelectContainer>
                  <StateAndCity>Cidade</StateAndCity>
                  <MyInput setValue={(value) => {
                    setCityInput(value);
                    setCityId(value === event.city ? event.cityId : undefined);
                    setIsCityOptionsVisible(value !== event.city);
                  }} placeholder="Cidade..." width="100%" name="city" id="city" type="text" value={cityInput} />
                  <CitiesContainer>
                    {filteredCities && filteredCities.length <= 5 && isCityOptionsVisible && filteredCities.map((city) => (
                      <City key={city.id} onClick={() => {
                        setCityInput(city.nome);
                        setCityId(city.id);
                        setIsCityOptionsVisible(false);
                      }}>{city.nome}</City>
                    ))}
                  </CitiesContainer>
                </CityInputAndSelectContainer>
              </GeneralHorizontalContainer>
              <GeneralVerticalContainer>
                <TypeOfEventContainer>
                  <Title>Tipo de evento</Title>
                  <Select value={typeOfEventId} onChange={(change) => setTypeOfEventId(Number(change.target.value))}>
                    {typesOfEvent?.map((type: TypeOfEvent) => <Option value={type.typeOfEventId} key={type.typeOfEventId}>{type.description}</Option>)}
                  </Select>
                </TypeOfEventContainer>
                <DateTimeContainer>
                  <Title>Data do evento</Title>
                  <DateTimeInput type="datetime-local" value={dateTimeInput} onChange={(change) => setDateTimeInput(change.target.value)} />
                </DateTimeContainer>
              </GeneralVerticalContainer>
              <DescriptionContainer>
                <Title>Descrição</Title>
                <Description style={{ ...genericInput, height: "4rem" }} placeholder="Descreva o evento..." value={eventDescriptionInput} onChange={(change) => setEventDescriptionInput(change.target.value)} name="description" />
              </DescriptionContainer>
            </MainCentralCard>
            <MainButtonContainer><MainButton title="Salvar" doOnClick={saveChanges} /></MainButtonContainer>
          </>
        )}
      </MainSection>
      <MyFooter />
    </MainBackgroundDiv>
  );
}

const TitleInputContainer = styled.div({ ...CreateAndEditEventStyles.TitleInputContainer });
const Title = styled.h2({ ...CreateAndEditEventStyles.Title });
const GeneralHorizontalContainer = styled.div`
  display: flex;
  justify-content: space-around;
`;
const GeneralVerticalContainer = styled.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
`;
const StateInputContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1em;
  width: 30%;
`;
const StateAndCity = styled.h2`
  align-self: flex-start;
  color: ${colors.titleInDarkBackground};
  font-family: ${fonts.labelFont};
  font-size: 1.5em;
`;
const Select = styled.select`
  font-family: ${fonts.cardFont};
  width: 7em;
`;
const Option = styled.option`
  font-family: ${fonts.cardFont};
  height: 20%;
`;
const CityInputAndSelectContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 1em;
  width: 40%;
`;
const CitiesContainer = styled.div`
  display: flex;
  flex-direction: column;
`;
const City = styled.button`
  background-color: aliceblue;
  border: 0;
  font-family: ${fonts.cardFont};
  text-align: left;
`;
const TypeOfEventContainer = styled.div`
  margin: 1rem 0;
`;
const DateTimeContainer = styled.div``;
const DateTimeInput = styled.input`
  font-family: ${fonts.cardFont};
`;
const DescriptionContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  margin-top: 1rem;
  padding: 0 2rem 2rem;
`;
const Description = styled.textarea`
  &::placeholder {
    ${genericInput.placeholder}
  }
  &:focus {
    ${genericInput.focus}
  }
  &:not(:focus) {
    ${genericInput.not}
  }
`;
const MainButtonContainer = styled.div`
  display: flex;
  flex-grow: 1;
  justify-content: center;
  margin: 2rem 0;
  width: 100%;
`;
const Unavailable = styled.p`
  color: ${colors.titleInDarkBackground};
  font-family: ${fonts.cardFont};
`;
