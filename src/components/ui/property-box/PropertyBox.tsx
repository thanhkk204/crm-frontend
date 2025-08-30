'use client';

import styled from '@emotion/styled';

type PropertyBoxProps = {
  children: React.ReactNode;
  className?: string;
  title?: string;
  description?: string;
};

const StyledPropertyBoxContainer = styled.div`
  align-self: stretch;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  padding-right: 16px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
`;

const StyledPropertyBoxHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 8px;
`;

const StyledPropertyBoxTitle = styled.h3`
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0;
`;

const StyledPropertyBoxDescription = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin: 0;
`;

const StyledPropertyBoxContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const PropertyBox = ({
  children,
  className,
  title,
  description,
}: PropertyBoxProps) => (
  <StyledPropertyBoxContainer className={className}>
    {(title || description) && (
      <StyledPropertyBoxHeader>
        {title && <StyledPropertyBoxTitle>{title}</StyledPropertyBoxTitle>}
        {description && (
          <StyledPropertyBoxDescription>
            {description}
          </StyledPropertyBoxDescription>
        )}
      </StyledPropertyBoxHeader>
    )}
    <StyledPropertyBoxContent>{children}</StyledPropertyBoxContent>
  </StyledPropertyBoxContainer>
);
