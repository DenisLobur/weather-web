import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const data = [
  { time: '08:00', temp: 18 },
  { time: '12:00', temp: 22 },
  { time: '16:00', temp: 20 },
  { time: '20:00', temp: 17 },
];

function TodayView() {
  return (
    <div>
      <h2>Today's Weather</h2>
      <LineChart width={500} height={300} data={data}>
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <CartesianGrid stroke="#ccc" />
        <Line type="monotone" dataKey="temp" stroke="#8884d8" />
      </LineChart>
    </div>
  );
}

export default TodayView;