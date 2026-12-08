import { colors } from "./colors";
import { fonts } from "./fonts";

export const CreateAndEditEventStyles = {
  TitleInputContainer: {
    display: "flex",
    flexWrap: "wrap",
    marginBottom: "1em",
    padding: "1em 1em 0 1em",
    width: "100%",
  },
  Title: {
    alignSelf: "flex-start",
    color: `${colors.titleInDarkBackground}`,
    fontFamily: `${fonts.labelFont}`,
    fontSize: "1.5em",
    width: "100%",
  },
} as const;
