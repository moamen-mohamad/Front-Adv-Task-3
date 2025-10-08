import './HeadOfPage.css'

const HeadOfPage = ({ headContent }) => {

    const rowsConfig = [4, 3, 2, 1];

    let squareKey = 0;

    return (
        <div className="head-of-page-container">
            <div className='head-of-page'>
                <div className="head">
                    <span>{headContent.highlight}</span>
                    <h2>{headContent.title}</h2>
                </div>

                <div className="contant">
                    <p>{headContent.description}</p>
                </div>

                <div className="squares-container">
                    {rowsConfig.map((squareCount, rowIndex) => (
                        <div className="row" key={rowIndex}>
                            {[...Array(squareCount)].map((_, colIndex) => {
                                squareKey++;
                                return (
                                    <div className="square-container" key={squareKey}>
                                        <div className="black-square"></div>
                                        <div className="rectangle"></div>
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default HeadOfPage