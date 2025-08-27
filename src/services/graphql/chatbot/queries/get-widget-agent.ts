import { gql } from '@apollo/client';

export const GET_WIDGET_AGENT = gql`
  query GetWidgetAgent {
    getWidgetAgent {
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
      isWidgetEnabled
    }
  }
`;
