import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import App from './App';

describe('Lógica do Filtro EduCycle', () => {
  it('deve esconder itens com preço e mostrar apenas trocas ao ativar o toggle', () => {
    const { getByText, queryByText, getByRole } = render(<App />);

    // Verifica que o item de venda normal está presente inicialmente
    expect(getByText('Matemática A - 10.° Ano')).toBeTruthy();

    // Encontra o interruptor e ativa-o
    const toggleSwitch = getByRole('switch');
    fireEvent(toggleSwitch, 'onValueChange', true);

    // Validação principal: O item de venda foi removido da memória virtual
    expect(queryByText('Matemática A - 10.° Ano')).toBeNull();
    
    // O item marcado como "For Swap" continua a ser renderizado
    expect(getByText('Calculadora Gráfica TI-84')).toBeTruthy();
  });
});