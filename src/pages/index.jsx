import Trash from '../assets/react.svg'
import './styles.css'
import api from '../services/api'
import { useEffect } from 'react'

function Home() {

  let users = []

  async function getusers() {
    users = await api.get('/ususarios')
  }

  useEffect( ()=> {
      getusers()
  }, []
  )
  
  return (
    <div className='continer'>
      <form action="">
        <h1>cadastro de ususario</h1>
        <input placeholder='nome' type="text" name='name' />
        <input placeholder='idade' type="number" name='idade' />
        <input placeholder='email' type="email" name='email' />
        <button type='button'>cadastrar</button>
      </form>
      {users.map((user) => (
        <div className='card' >
          <div>
            <p>nome: {user.name}</p>
            <p>idade: {user.idade}</p>
            <p>email: {user.email} </p>
          </div>
          <button>
            <img src={Trash} />
          </button>
        </div>
      )
      )}

    </div>
  )
}

export default Home
