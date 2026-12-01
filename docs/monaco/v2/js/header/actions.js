export const actions = {
  renderAction: (event, matchElement) => {
    event.preventDefault();
    // console.log("event, matchElement : ", event, matchElement);

    window.open('output.html', '_blank', 'noopener,noreferrer');
  }
};

export default actions;