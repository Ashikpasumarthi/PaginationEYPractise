import React, { useState, useMemo, useCallback } from 'react';
const Pagination = () => {
    let dataPerPage = 5;
    let dataArray = ['Ashik', 'Ashish', 'Rahul', 'Ramesh', 'Suresh', 'Mahesh', 'Rajesh', 'Dinesh', 'Lokesh', 'Mukesh', 'Rakesh', 'Ganesh', 'Umesh', 'Naresh', 'Paresh', 'Hitesh', 'Nitesh', 'Yogesh', 'Yogita', 'Sunita', 'Anita', 'Kavita', 'Savita', 'Meena', 'Reena', 'Leena', 'Seema', 'Beena', 'Veena', 'Tina', 'Rina', 'Mina', 'Dina', 'Pina', 'Lina', 'Gina'];
    const [page, setPage] = useState(1);

    let totalData = dataArray.length;
    console.log(totalData);
    let noOfPages = Math.ceil(totalData / dataPerPage);
    let num = Array.from({ length: noOfPages }, (_, i) => i + 1);

    let paginatedData = useMemo(() => {
        let start = (page - 1) * dataPerPage;
        let end = start + dataPerPage;
        return dataArray.slice(start, end);
    }, [page])

    const handleBtn = useCallback((pageNumber) => {
        setPage(pageNumber);
    }, []);

    const handleNext = useCallback(() => {
        setPage((prevPage) => Math.min(prevPage + 1, noOfPages));
    }, [page]);

    const handlePrev = useCallback(() => {
        setPage((prevPage) => Math.max(prevPage - 1, 1));
    }, [page]);





    return (
        <>
            <div><button onClick={() => handlePrev()}>Prev</button>
                <div>{num.map((item, index) => <button onClick={() => handleBtn(item)} key={item}>{item}</button>)}</div>
                <button onClick={() => handleNext()}>Next</button>
            </div>

            <div>{paginatedData.map((data, index) => <div key={index}>{data}</div>)}</div>
        </>
    )
}

export default Pagination;