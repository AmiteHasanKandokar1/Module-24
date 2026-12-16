interface Student {
    name: string;
    marks: number[];
}

interface Result {
    name: string;
    average: number;
    result: string;
}

const getStudentResult = (student: Student):Result => {
    const marks: number[] = student.marks
    const totalMarks: number = marks.reduce((sum, mark) => sum + mark, 0)

    const averageMarks:number = totalMarks/marks.length;
    const result:string = averageMarks >= 40 ? 'Passed' : 'Failed';

    const r ={
        name:student.name,
         average:averageMarks,
        result: result
    }

    return r;
}

console.log(getStudentResult({
    name: "Rafi",
    marks: [80, 75, 90, 85]
}));

console.log(getStudentResult({
    name: "Nabil",
    marks: [30, 35, 40, 25]
}))
