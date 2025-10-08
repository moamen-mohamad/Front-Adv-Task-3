import './SliderFilter.css';

const SliderFilter = ({ onFilterChange, activeFilter }) => {
    const filters = [
        { label: 'All', key: 'all' },
        { label: 'Classrooms', key: 'classrooms' },
        { label: 'Library', key: 'library' },
        { label: 'Science Lab', key: 'scienceLab' },
        { label: 'Computer Lab', key: 'computerLab' },
        { label: 'Garden and Nature Area', key: 'gardenAndNatureArea' },
    ];

    return (
        <div className="slider-filter-container">
            {filters.map((filter) => (
                <button
                    key={filter.key}
                    className={`filter-button ${activeFilter === filter.key ? 'active' : ''}`}
                    onClick={() => onFilterChange(filter.key)}
                >
                    {filter.label}
                </button>
            ))}
        </div>
    );
};

export default SliderFilter;