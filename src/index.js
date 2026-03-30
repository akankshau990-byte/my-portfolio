import { ThemeProvider } from './Context';
import ReactDOM from 'react-dom';
import App from './App';



ReactDOM.render(

  <ThemeProvider>
    <App />,
</ThemeProvider> ,
  document.getElementById('root')
);

