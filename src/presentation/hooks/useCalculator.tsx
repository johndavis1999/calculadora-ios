import { useEffect, useRef, useState } from "react"

enum Operator {
    add = '+',
    substract = '-',
    multiply = 'x',
    divide = '÷'
}

export const useCalculator = () => {
    const [formula, setFormula] = useState('');

    const [number, setNumber] = useState('0');
    const [prevNumber, setPrevNumber] = useState('0');

    const lastOperation = useRef<Operator>(null);

    useEffect(() => {
        if (lastOperation.current) {
            const firstFormulaPart = formula.split(' ').at(0);
            setFormula(`${firstFormulaPart} ${lastOperation.current} ${number}`);
        } else {
            setFormula(number);
        }
    }, [number]);

    useEffect(() => {
        const subResult = calculateSubResult();
        setPrevNumber(`${subResult}`)
    }, [formula])

    const buildNumber = (numberString: string) => {
        if (number.includes('.') && numberString === '.') return;
        if (number.startsWith('0') || number.startsWith('-0')) {
            //Validar que haya un punto decimal
            if (numberString === '.') {
                return setNumber(number + numberString)
            }

            //Validar si es otro 0 y no hay punto
            if (numberString === '0' && number.includes('.')) {
                return setNumber(number + numberString);
            }

            //Validar si es diferente de 0, no hay punto decimal y es primer numero
            if (numberString !== '0' && !number.includes('.')) {
                return setNumber(numberString)
            }
            //Evitar 0000
            if (numberString === '0' && !number.includes('.')) return;
            return setNumber(number + numberString);
        };
        setNumber(number + numberString)
    }

    const clean = () => {
        setNumber('0');
        setPrevNumber('0');
        lastOperation.current = null;
        setFormula('');
    }

    const deleteOperation = () => {
        let currentSign = '';
        let temporalNumber = number;

        if (number.includes('-')) {
            currentSign = '-';
            temporalNumber = number.substring(1); //-888 => 888
        }

        if (temporalNumber.length > 1) {
            return setNumber(currentSign + temporalNumber.slice(0, -1))
        }

        setNumber('0')
    }

    const toggleSign = () => {
        if (number.includes('-')) {
            return setNumber(number.replace('-', ''))
        }

        setNumber('-' + number);
    }

    const setLastNumber = () => {
        calculateResult();
        if (number.endsWith('.')) {
            setPrevNumber(number.slice(0, -1))
        } else {
            setPrevNumber(number)
        }
        setNumber('0')
    }

    const addOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.add;
    }

    const substractOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.substract;
    }

    const multiplyOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.multiply;
    }

    const divideOperation = () => {
        setLastNumber();
        lastOperation.current = Operator.divide;
    }

    const calculateResult = () => {
        const result = calculateSubResult();
        setFormula(`${result}`);
        lastOperation.current = null;
        setPrevNumber('0');
    }

    const calculateSubResult = ():number => {
        const [firstValue, operation, secondValue] = formula.split(' ');

        const num1 = Number(firstValue);
        const num2 = Number(secondValue);

        if(isNaN(num2)) return num1;


        switch (operation) {
            case Operator.add:
                return num1 + num2;
                break;
            case Operator.substract:
                return num1 - num2;
                break;
            case Operator.multiply:
                return num1 * num2;
                break;
            case Operator.divide:
                return num1 / num2;
                break;
            default:
                throw new Error('Syntax error')
        }
    }

    return {
        //Properties
        number,
        prevNumber,
        formula,

        //Methods
        buildNumber,
        clean,
        deleteOperation,
        toggleSign,
        addOperation,
        substractOperation,
        multiplyOperation,
        divideOperation,
        calculateResult
    }
}