import React from 'react';
import { Line, LineChart, ReferenceLine, XAxis, YAxis } from 'recharts';

 const resultData =[
  { "id": 1, 
    "name": "Student 1", 
    "physics": 85, 
    "chemistry": 78, 
    "math": 92 },
  { "id": 2, 
    "name": "Student 2", 
    "physics": 72, 
    "chemistry": 69, 
    "math": 75 },
  { "id": 3, 
    "name": "Student 3", 
    "physics": 90, "chemistry": 88, 
    "math": 95 },
  { "id": 4, 
    "name": "Student 4", 
    "physics": 66, "chemistry": 70, 
    "math": 68 },
  { "id": 5, 
    "name": "Student 5", 
    "physics": 78, "chemistry": 82, 
    "math": 80 },
  { "id": 6, 
    "name": "Student 6", 
    "physics": 88, 
    "chemistry": 85, 
    "math": 89 },
  { "id": 7, 
    "name": "Student 7", 
    "physics": 59, "chemistry": 64, 
    "math": 61 },
  { "id": 8, 
    "name": "Student 8", 
    "physics": 91, "chemistry": 90, 
    "math": 93 },
  { "id": 9, 
    "name": "Student 9", 
    "physics": 74, "chemistry": 76, 
    "math": 79 },
  { "id": 10, 
    "name": "Student 10", 
    "physics": 82, 
    "chemistry": 80, 
    "math": 85 }
];
const ResultsChart = () => {
    return (
        <div>
            <LineChart width={800} height={500} data={resultData}>
                <XAxis datakey="name"></XAxis>
                <YAxis></YAxis>
                <Line dataKey="math"></Line>
                <Line dataKey='chemistry' stroke="red"></Line>
            </LineChart>
        </div>
    );
};

export default ResultsChart;