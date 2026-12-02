const badge = async () => {
    try {
        const data = await fetch("http://localhost:3000/badge")
        const res = await data.json()
        console.log(res)
    }
    catch (error) {
        console.log(error.message);
    }
};
export default badge;