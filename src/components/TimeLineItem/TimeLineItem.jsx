import './TimeLineItem.css'

const TimeLineItem = ({ itemsInfo }) => {
    return (
        <div className='time-line-item'>
            <div className="date">
                <div className="line-circle-container">
                    <div className="circle circle-1"></div>
                    <div className="transverse-line">
                        <div className="line-black"></div>
                    </div>
                    <div className="circle circle-2"></div>
                </div>
                <div className="rectangle">
                    <img src="/assets/images/square.png" alt="" />
                    <span>{itemsInfo.year}</span>
                </div>
            </div>
            <div className="content">
                <h3>{itemsInfo.title}</h3>
                <p>{itemsInfo.description}</p>
            </div>
        </div>
    )
}

export default TimeLineItem
