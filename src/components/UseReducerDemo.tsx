import React, { useReducer } from 'react'

interface State {
    count : number
}

type Action =
  | { type: 'increment' }
  | { type: 'decrement' };

const initialState : State = {count : 0};

const reducer = (state: State, action: Action) =>{
    switch(action.type){
        case  'increment' :
            return {count : state.count + 1};
        case 'decrement' :
            return {count : state.count -1};
        default:
            return state;
    }

}

const UseReducerDemo = () => {

  const [state , dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h2>{state.count}</h2>
      <button onClick={()=>{dispatch({type: 'increment'})}}>+</button>
      <button onClick={()=>{dispatch({type: 'decrement'})}}>-</button>
    </div>
  )
}

export default UseReducerDemo
