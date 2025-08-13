function pagingation(list: Array<any>, current: number = 1, perPage: number = 10, showslide: number = 2) {
    const totalPage = Math.ceil(list.length / perPage);
    let previous, next;
    let slides = []

    if (current < 1) current = 1;
    if (current > totalPage) current = totalPage;

    const startIndex = (current - 1) * perPage;
    const endIndex = current * perPage;

    const data = list.slice(startIndex, endIndex);

    let start = Math.max(1, current - showslide);
    let end = Math.min(totalPage, current + showslide);

    if (current <= showslide) {
        end = Math.min(totalPage, showslide * 2 + 1);
    }

    if (current > totalPage - showslide) {
        start = Math.max(1, totalPage - showslide * 2);
    }
    const pages = [];
    for (let i = start; i <= end; i++) {
        pages.push(i);
    }
    return {
        data,
        pages,
        totalPage,
        prev: current > 1 ? current - 1 : null,
        next: current < totalPage ? current + 1 : null
    };

}
export { pagingation }