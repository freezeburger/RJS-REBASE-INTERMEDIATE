

//import locale
import Header from "@/components/Header";


const HomePage = () => {

    const title = 'Home Page';

    const handleClick = () => {
        console.log('Title clicked');
    };

    return (
        <div className="p-5 bg-body rounded-3 shadow-sm">
            <Header>
                TITLE 2
            </Header>
            <h1 className="h4 text-body-secondary mb-0" onClick={handleClick}>{ title.toUpperCase()}</h1>
        </div>
    )
}


export default HomePage;
