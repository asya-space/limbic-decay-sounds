import './app-filter.css';

const AppFilter = (props) =>  {
    return (
        <div className="btn-group">
            <button 
                className="btn btn-outline-light" 
                type="button"
                onClick={() => props.onUpdateAll('all')}>
                All sounds
            </button>
            <button 
                className="btn btn-outline-light" 
                type="button"
                onClick={() => props.onUpdateFave('fave')}>
                Favorites
            </button>
            <button 
                className="btn btn-outline-light" 
                type="button"
                onClick={() => props.onUpdateListened('15 times')}>
                Listened more 15 times
            </button>
        </div>
    )
}

export default AppFilter;