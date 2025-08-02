function Range(start, end) {
    console.log(end)
    if (typeof end === "undefined") {
        end = start;
        start = 0;
    }
    let array = [];
    for (let i = start; i < end; i++) {
        array.push(i);
    }
    return array;
}

export default Range;