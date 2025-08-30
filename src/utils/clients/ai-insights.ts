export const arrActionPanel = [
  'red',
  'green',
  'orange',
  'purple',
  'blue',
  'gray',
  'violet',
  'teal',
  'yellow',
  'pink',
];

export const randomColorArr = () => {
  return arrActionPanel?.[Math.floor(Math.random() * arrActionPanel.length)];
};
