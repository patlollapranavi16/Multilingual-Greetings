import './index.css''

const TabItem = ({details, changeState, isActive}) => {
    const {id, buttonText} = details
    const buttonClass = isActive ? 'active-button' : 'button'

    const handleClick = () => {
        changeState(id)
    }

    return (
        <li className="list-item">
           <button 
              type="button"
              className={buttonClass}
              onClick={handleClick}
              data-testid={`language-${buttonText.toLowerCase()}`}
            >
              {buttonText}
            </button>
        </li>
    )
}

export default TabItem