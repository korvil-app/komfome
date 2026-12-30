// K-ONECTOR:motor:k-omfome — carrega o motor aberto da dona sob demanda (pesos no aparelho)
export const MOTOR={"ia": "K-OMFOME", "key": "k-omfome", "motor": "Open Food Facts", "licenca": "ODbL (dados)", "fonte": "openfoodfacts/openfoodfacts-server", "uso": "comida/nutricao dados abertos", "repo_dona": "komfome", "regra": "arquivo do motor SO na dona; outras IAs so comando/link K-ONECTOR, sem duplicar arquivo inteiro", "pesos": "pesos grandes baixam uma vez no aparelho dele, nao pesam no repo"};
export async function carregarMotor(){return MOTOR}
