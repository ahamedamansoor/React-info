const element = React.createElement('div', { id: 'hello-div' },
    React.createElement('h1', { id: 'hello' }, 'hello world'));
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(element);