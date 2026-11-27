import StatisticLine from './StatisticLine'

function Statistics({ red, blue, yellow }) {

  return (
    <div>
      <h2>Statistics</h2>

      <StatisticLine text="red" value={red} /> 
      <StatisticLine text="Blue" value={blue} />
      <StatisticLine text="Yellow" value={yellow} />
    </div>
  )
}

export default Statistics