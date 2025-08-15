export const arrActionPanel = ['red', 'green', 'orange', 'purple', 'blue', 'gay'];

export const randomColorArr = () => {
  return arrActionPanel?.[Math.floor(Math.random() * arrActionPanel.length)];
};
