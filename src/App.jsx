import Rating from './components/Rating';

const App = () => {
  return (
    <div>
      <Rating
        heading='My custom heading!'
        color='red'
        feedbackMessages={['Hate it!', 'Love it', 'Meh', 'Like it', 'Love it']}
      />
    </div>
  );
};

export default App;
