# 💰 tax-cli

Um **CLI simples em Node.js + TypeScript** para calcular **impostos sobre ganho de capital** em operações de compra e venda de ações.  

---

## 📦 Funcionalidades

- 📈 Cálculo do **preço médio ponderado de compra**  
- 💵 Cálculo de **lucro ou prejuízo por operação**  
- 💸 Determina o **imposto a pagar (20%)** sobre lucros tributáveis  
- 🖥️ **Interface CLI** interativa usando `readline`  
- ✅ **Testes** com Jest  

---

## ⚙️ Tecnologias

- [Node.js](https://nodejs.org/) 18+
- [TypeScript](https://www.typescriptlang.org/)
- [ts-node](https://typestrong.org/ts-node/)
- [Jest](https://jestjs.io/) para testes

---

# Acesse a pasta do projeto
cd tax-cli

# Instale as dependências
npm install

## ▶️ Uso

### 1. Executar o CLI

```bash
npm run start
```

## 🧮 Exemplo de entrada e saída

### Entrada:

```json
[
  { "operation": "buy", "unit-cost": 10.00, "quantity": 10000 },
  { "operation": "sell", "unit-cost": 20.00, "quantity": 5000 },
  { "operation": "sell", "unit-cost": 5.00, "quantity": 5000 }
]
```

### Saída

```json
[
  { "tax": 0.0 },
  { "tax": 20000.0 },
  { "tax": 0.0 }
]
```

## 🧪 Testes

Execute os testes usando o comando:

```bash
npm run test
```

## 📜 Checklist de Regras

- [x] O imposto é de **20%** sobre o lucro obtido na operação de venda.  
- [x] O imposto só é cobrado quando o **preço de venda** é superior ao **preço médio ponderado de compra**.  
- [x] Cada operação é calculada de forma independente, respeitando a ordem cronológica das operações.  
- [x] O cálculo do **preço médio ponderado** é atualizado após cada compra:  

```
nova-média-ponderada =
((quantidade-atual * média-ponderada-atual) + (quantidade-comprada * valor-compra))
/ (quantidade-atual + quantidade-comprada)

```


- [x] Operações com **preço de venda abaixo do preço médio** não geram imposto, pois representam **prejuízo**.  
- [x] Há **isenção de imposto** em vendas que:  
  - [x] Têm **valor total de venda igual ou inferior a R$ 20.000,00**, independentemente do lucro.  
  - [x] Resultam em **prejuízo**, mesmo que o valor da venda seja superior a R$ 20.000,00.  

- [x] O resultado de cada operação é exibido no formato:  

```json
[{"tax": 0.0}, {"tax": 1000.0}]
```

## 📂 Estrutura do Projeto

```json
tax-cli
 ├─ bin/               # Ponto de entrada do CLI
 ├─ src/               # Funções principais de cálculo
 ├─ package.json
 └─ README.md
```