import React from 'react';

const Workflow = () => {
  return (
    <div>
      <iframe
        src="https://crmagent.crmsales.vn"
        title="CRM Agent Workflow"
        style={{ width: '100%', height: '100vh', border: 'none' }}
        // eslint-disable-next-line react-dom/no-unsafe-iframe-sandbox
        sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
      />
    </div>
  );
};

export default Workflow;
