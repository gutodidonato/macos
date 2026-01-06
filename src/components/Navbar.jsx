import dayjs from "dayjs"
import { navLinks, navIcons } from "#constants"

function Navbar() {
  return (
    <nav>
      <div>
        <img src="/images/logo.svg" alt="logo" />
        <p className='font-bold'>Luis Portfolio</p>

        <ul>
          {navLinks.map(({id, name, type}) => (
            <li key={id}> 
              <p>
                {name}
              </p>
            </li>
          ))}
        </ul>
        </div>
      <div>

        <div>
          <ul>
            {navIcons.map(( {id, img})=> (
              <li key={id}>
                <img src={img} className="icon-hover" alt={`icon-${id}`} />
              </li>
            ))}

          </ul>
          <time>{dayjs().format("ddd MMM D - h:mm A")}</time>
        </div>
      </div>
    </nav>
  )
}

export default Navbar