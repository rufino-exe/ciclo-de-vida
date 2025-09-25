import React, { useState, useEffect } from 'react';
import './App.css';

function Contador() {
    const [contador, setContador] = useState(0);
    
    // useEffect com array de dependências vazio:
    // Comportamento similar ao componentDidMount (montagem)
    useEffect(() => {
        console.log('Componente montado!');
    }, []); 
    
    // useEffect com dependência no estado 'contador':
    // Comportamento similar ao componentDidMount e componentDidUpdate
    useEffect(() => {
        document.title = `Contagem: ${contador}`;
        console.log(`Componente atualizado ou montado. Novo valor do contador: ${contador}`);
        
        // O retorno da função (função de limpeza)
        // Comportamento similar ao componentWillUnmount (desmontagem)
        return () => {
            console.log('Função de limpeza executada. O contador será removido.');
        };
    }, [contador]);
    
    const incrementar = () => {
        setContador(contador + 1);
    };
    
    return (
        <div>
            <h2>Contador Simples</h2>
            <p>O contador está em: {contador}</p>
            <button onClick={incrementar}>Incrementar</button>
        </div>
    );
}

export default Contador;

