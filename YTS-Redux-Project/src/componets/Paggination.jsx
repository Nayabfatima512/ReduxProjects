import React from 'react'
import { setPage } from '../redux/filterSlice';
import { useDispatch, useSelector } from 'react-redux';


export const Paggination = ({ totalPage }) => {
    const dispatch = useDispatch();
    const currentPage = useSelector((state)=>state.filters.page);

    const handlePageChange  = (page)=>{
        dispatch(setPage(page));

    }

    const middlePages = [];


    if (totalPage <= 1) return null;
    // for middle pages
    let start = 1;
    let end = Math.min(totalPage, 8);
    if (currentPage > 4) {
        start = Math.max(1, currentPage - 3);
        end = Math.min(totalPage, currentPage + 3);
    }
    for (let i = start; i <= end; i++) {
        middlePages.push(i);
    }

    const normalBtn =
        "px-3.5 py-2 rounded border border-zinc-700 bg-[#1d1d1d] text-white font-semibold text-sm hover:bg-[#6ac045] hover:border-[#6ac045] transition-colors cursor-pointer";
    const activeBtn =
        "px-3.5 py-2 rounded border bg-[#6ac045] border-[#6ac045] text-white font-semibold text-sm cursor-pointer";

    return (
        <div className="flex flex-wrap justify-center items-center gap-1.5 my-8 select-none">
        {/* // hide buttons */}
            {
                currentPage > 2 && (
                    <button onClick={()=>handlePageChange(1)} className={normalBtn}> « First</button>
                )
            }
            {
                currentPage > 1 && (
                    <button onClick={()=>handlePageChange(currentPage-1)} className={normalBtn}> « Previous</button>
                )
            }
            {
                start > 1 && (
                    <button onClick={()=> handlePageChange(1)}  className={normalBtn}>1</button>
                )
            }

            {
                start > 2 && (
                    <button onClick={()=>handlePageChange(2)} className={normalBtn}>2</button>
                )
            }

        {/* //left ... dots */}
            {
                start > 3 && (
                    <span className="px-3.5 py-2 rounded border border-zinc-700 bg-[#1d1d1d] text-zinc-400 font-semibold text-sm">...</span>
                )
            }


            {
                middlePages.map((num) => (
                    <button key={num} onClick={()=>handlePageChange(num)} className={currentPage === num ? activeBtn : normalBtn}>
                        {num}</button>
                ))
            }
            {
                end < totalPage && (
                    <span className="px-3.5 py-2 rounded border border-zinc-700 bg-[#1d1d1d] text-zinc-400 font-semibold text-sm">...</span>
                )
            }

            {currentPage < totalPage && (
                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    className={normalBtn}
                >
                    Next »
                </button>
            )}
        </div>
    )
}
