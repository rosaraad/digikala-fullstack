const slider = async () => {
    try {
        const data = await fetch("http://localhost:3000/slider")
        const res = await data.json()
        console.log(res)
    }
    catch (error) {
        console.log(error.message);
    }
};
export default slider;