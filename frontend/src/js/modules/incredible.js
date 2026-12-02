const incredible = async () => {
    try {
        const data = await fetch("http://localhost:3000/incredible")
        const res = await data.json()
        console.log(res)

    }
    catch (error) {
        console.log(error.message);
    }
};
export default incredible;