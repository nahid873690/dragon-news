import React, { use } from 'react';
import { Bar, BarChart, YAxis } from 'recharts';

const MarksChart = ({markspromise}) => {
   
    const marksDataRes = use(markspromise);
    const marksData = marksDataRes.data;

    //  data procesing for the chart 
    const marksChartData = marksData.map(studentData => {
        const student ={
            id: studentData.student_id,
            name: studentData.name,
            physics:studentData.marks.physics,
            chemistry: studentData.marks.chemistry,
            math: studentData.marks.math
        }
        const avg =(student.physics + student.chemistry + student.math)/3;
        student.avg = avg;
        return student;
    })
    console.log(marksChartData);
    return (
        <div>
            <BarChart width={500} height={300} data={marksChartData}>
                <XAxis dataKey="name"></XAxis>
                <YAxis></YAxis>
                <Bar dataKey="avg" fill='yellow'></Bar>
                <Bar dataKeys="chemistry" fill='blue'></Bar>
            </BarChart>
        </div>
    );
};

export default MarksChart;