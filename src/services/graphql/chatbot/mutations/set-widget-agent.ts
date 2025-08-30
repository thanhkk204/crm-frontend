import { gql } from '@apollo/client';

export const SET_WIDGET_AGENT = gql`
  mutation SetWidgetAgent($input: SetWidgetAgentInput!) {
    setWidgetAgent(input: $input) {
      id
      name
      avatar
      backgroundColor
      description
      widgetPosition
      widgetSize
      widgetTheme
      widgetAutoOpen
      widgetGreeting
      openingMessageBlocknote
      openingMessageMarkdown
      openingQuestions
    }
  }
`;
