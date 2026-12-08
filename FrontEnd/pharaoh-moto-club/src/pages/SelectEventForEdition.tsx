import { useQuery } from "@tanstack/react-query";
import { MainBackgroundDiv } from "../components/MainBackgroundDiv";
import { MainSection } from "../components/MainSection";
import { MyFooter } from "../components/MyFooter";
import { Nav } from "../components/Nav";
import { ClaimsContext } from "../components/ClaimsContext";
import { useContext } from "react";
import { getEventsByAuthor } from "../api/config/services/eventService";
import ThereIsNothingToRender from "../components/ThereIsNothingToRender";
import { EventCard } from "../components/EventCard";
import type { EventByAuthor } from "../types/globalTypes";
import { useNavigate } from "react-router";
import styled from "styled-components";

export default function SelectEventForEdition() {
  const claims = useContext(ClaimsContext);
  const navigate = useNavigate();

  const { data: eventsByAuthor } = useQuery({
    queryKey: ["eventsByAuthor", claims?.memberId],
    enabled: claims?.memberId != null,
    queryFn: () => {
      if(claims != undefined) return getEventsByAuthor(claims?.memberId);
    },
  });

  const eventsList = eventsByAuthor?.map((eventItem: EventByAuthor) =>{
    return(
      <CardContainer onClick={()=> navigate(`/event/edit/${eventItem.eventId}`)}>
        <EventCard
        key={eventItem.eventId}
          date={eventItem.beginningOfEvent}
          description={eventItem.title}
          eventId={String(eventItem.eventId)}
        ></EventCard>
      </CardContainer>
    );
  });

  return (
    <MainBackgroundDiv>
      <Nav title="Selecione o evento"></Nav>
      <MainSection>
        {eventsByAuthor && eventsByAuthor?.length < 1 ? (
          <ThereIsNothingToRender title="Você não tem eventos futuros marcados" />
        ) : (
          eventsList
        )}
      </MainSection>
      <MyFooter></MyFooter>
    </MainBackgroundDiv>
  );
}

const CardContainer = styled.ul`
  display: flex;
  justify-content: center;
  width: 100%;
`;
