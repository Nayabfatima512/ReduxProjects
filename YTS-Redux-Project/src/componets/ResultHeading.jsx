
import React from "react";
import { useSelector } from "react-redux";
import { FILTER_DATA } from "../util/Data";

export function ResultsHeading() {

    const { quality, orderBy } = useSelector(
        (state) => state.filters
    );

    const hasQuality = quality && quality !== "all";
    const hasOrder = orderBy && orderBy !== "date_added-desc";

    if (!hasQuality && !hasOrder) {
        return (
            <h2 className="text-center text-2xl font-semibold text-[#6ac045] mb-6">
                YTS YIFY Movies
            </h2>
        );
    }

    const orderLabel = FILTER_DATA.orderBy.options
        .find((item) => item.value === orderBy)
        ?.label.toLowerCase();

    return (
        <h2 className="text-center text-2xl font-semibold text-[#6ac045] mb-6">

            {hasQuality && (
                <span className="text-sky-400">
                    {quality}{" "}
                </span>
            )}

            <span>YTS YIFY Movies</span>

            {hasOrder && (
                <span className="text-sky-400">
                    {" "} (ordered by{" "}
                    <span className="italic">{orderLabel}</span>)
                </span>
            )}

        </h2>
    );
}
