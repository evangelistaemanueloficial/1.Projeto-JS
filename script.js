
const convertButton = document.querySelector("#convertButton");
const typesOfCurrenciesToConvert = document.querySelector("#typesOfCurrenciesToConvert");
const CurrencyTypesConverted = document.querySelector("#CurrencyTypesConverted");

function convertValue() {
    const inputValue = document.querySelector("#inputValue").value;
    const currencyValueToConvert = document.querySelector(".currencyValueToConvert");
    const currencyVelueConverted = document.querySelector(".currencyVelueConverted");

    const dollarToDay = {
        DolarToReal: 0.19,
        DolarToEuro: 1.19,
        DolarToBitcoin: 67.221,
        DolarToLibra: 1.37,
        DolarToDolar: 1
    };
    const euroToDay = {
        EuroToReal: 0.16,
        EuroToDolar: 0.84,
        EuroToBitcoin: 56.465,
        EuroToLibra: 1.15,
        EuroToEuro: 1
    };
    const bitcoinToDay = {
        BitcoinToReal: 0.0000028,
        BitcoinToDolar: 0.0000149,
        BitcoinToEuro: 0.0000177,
        BitcoinToLibra: 0.0000204,
        BitcoinToBitcoin: 1
    };
    const libraToDay = {
        LibraToReal: 0.14,
        LibraToDolar: 0.73,
        LibraToEuro: 0.87,
        LibraToBitcoin: 49.102,
        LibraToLibra: 1
    };
    const realToDay = {
        RealToReal: 1,
        RealToDolar: 5.2,
        RealToEuro: 6.2,
        RealToBitcoin: 351.455,
        RealToLibra: 7.1
    };

    if (CurrencyTypesConverted.value === "USD" && typesOfCurrenciesToConvert.value === "USD") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputValue / dollarToDay.DolarToDolar);
    }
    if (CurrencyTypesConverted.value === "USD" && typesOfCurrenciesToConvert.value === "EUR") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputValue / euroToDay.EuroToDolar);
    }
    if (CurrencyTypesConverted.value === "USD" && typesOfCurrenciesToConvert.value === "BTC") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputValue / bitcoinToDay.BitcoinToDolar);
    }
    if (CurrencyTypesConverted.value === "USD" && typesOfCurrenciesToConvert.value === "GBP") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputValue / libraToDay.LibraToDolar);
    }
    if (CurrencyTypesConverted.value === "USD" && typesOfCurrenciesToConvert.value === "BRL") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputValue / realToDay.RealToDolar);
    }

    if (CurrencyTypesConverted.value === "EUR" && typesOfCurrenciesToConvert.value === "USD") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputValue / dollarToDay.EuroToDolar);
    }
    if (CurrencyTypesConverted.value === "EUR" && typesOfCurrenciesToConvert.value === "EUR") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputValue / euroToDay.EuroToEuro);
    }
    if (CurrencyTypesConverted.value === "EUR" && typesOfCurrenciesToConvert.value === "BTC") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputValue / bitcoinToDay.BitcoinToEuro);
    }
    if (CurrencyTypesConverted.value === "EUR" && typesOfCurrenciesToConvert.value === "GBP") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputValue / libraToDay.LibraToEuro);
    }
    if (CurrencyTypesConverted.value === "EUR" && typesOfCurrenciesToConvert.value === "BRL") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputValue / realToDay.RealToEuro);
    }

    if (CurrencyTypesConverted.value === "BTC" && typesOfCurrenciesToConvert.value === "USD") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(inputValue / dollarToDay.DolarToBitcoin);
    }
    if (CurrencyTypesConverted.value === "BTC" && typesOfCurrenciesToConvert.value === "EUR") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(inputValue / euroToDay.EuroToBitcoin);
    }
    if (CurrencyTypesConverted.value === "BTC" && typesOfCurrenciesToConvert.value === "BTC") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(inputValue / bitcoinToDay.BitcoinToBitcoin);
    }
    if (CurrencyTypesConverted.value === "BTC" && typesOfCurrenciesToConvert.value === "GBP") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(inputValue / libraToDay.LibraToBitcoin);
    }
    if (CurrencyTypesConverted.value === "BTC" && typesOfCurrenciesToConvert.value === "BRL") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(inputValue / realToDay.RealToBitcoin);
    }

    if (CurrencyTypesConverted.value === "GBP" && typesOfCurrenciesToConvert.value === "USD") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "GBP"
        }).format(inputValue / dollarToDay.DolarToLibra);
    }
    if (CurrencyTypesConverted.value === "GBP" && typesOfCurrenciesToConvert.value === "EUR") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "GBP"
        }).format(inputValue / euroToDay.EuroToLibra);
    }
    if (CurrencyTypesConverted.value === "GBP" && typesOfCurrenciesToConvert.value === "BTC") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "GBP"
        }).format(inputValue / bitcoinToDay.BitcoinToLibra);
    }
    if (CurrencyTypesConverted.value === "GBP" && typesOfCurrenciesToConvert.value === "GBP") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "GBP"
        }).format(inputValue / libraToDay.LibraToLibra);
    }
    if (CurrencyTypesConverted.value === "GBP" && typesOfCurrenciesToConvert.value === "BRL") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "GBP"
        }).format(inputValue / realToDay.RealToLibra);
    }

    if (CurrencyTypesConverted.value === "BRL" && typesOfCurrenciesToConvert.value === "USD") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputValue / dollarToDay.DolarToReal);
    }
    if (CurrencyTypesConverted.value === "BRL" && typesOfCurrenciesToConvert.value === "EUR") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputValue / euroToDay.EuroToReal);
    }
    if (CurrencyTypesConverted.value === "BRL" && typesOfCurrenciesToConvert.value === "BTC") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputValue / bitcoinToDay.BitcoinToReal);
    }
    if (CurrencyTypesConverted.value === "BRL" && typesOfCurrenciesToConvert.value === "GBP") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputValue / libraToDay.LibraToReal);
    }
    if (CurrencyTypesConverted.value === "BRL" && typesOfCurrenciesToConvert.value === "BRL") {
        currencyVelueConverted.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputValue / realToDay.RealToReal);
    }

    if (typesOfCurrenciesToConvert.value === "USD") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD"
        }).format(inputValue);
    }
    if (typesOfCurrenciesToConvert.value === "EUR") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "EUR"
        }).format(inputValue);
    }
    if (typesOfCurrenciesToConvert.value === "BTC") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "BTC"
        }).format(inputValue);
    }
    if (typesOfCurrenciesToConvert.value === "GBP") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("de-DE", {
            style: "currency",
            currency: "GBP"
        }).format(inputValue);
    }
    if (typesOfCurrenciesToConvert.value === "BRL") {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputValue);
    }
}

function changeCurrency() {
    const currencyName = document.getElementById("currencyName");
    const currencyImage = document.getElementById("currencyImg");

    if (CurrencyTypesConverted.value === "USD") {
        currencyName.innerHTML = "Dólar Americano";
        currencyImage.src = "./assets/Dólar.png";
    }
    if (CurrencyTypesConverted.value === "EUR") {
        currencyName.innerHTML = "Euro";
        currencyImage.src = "./assets/Euro.png";
    }
    if (CurrencyTypesConverted.value === "BTC") {
        currencyName.innerHTML = "Bitcoin";
        currencyImage.src = "./assets/Bitcoin.png";
    }
    if (CurrencyTypesConverted.value === "GBP") {
        currencyName.innerHTML = "Libra Esterlina";
        currencyImage.src = "./assets/Libra.png";
    }
    if (CurrencyTypesConverted.value === "BRL") {
        currencyName.innerHTML = "Real Brasileiro";
        currencyImage.src = "./assets/Real.png";
    }

    convertValue();
}

function changeCurrencyTypesToConvert() {
    const currencyName = document.getElementById("currencyNameSelect");
    const currencyImage = document.getElementById("currencyImgSelect");

    if (typesOfCurrenciesToConvert.value === "USD") {
        currencyName.innerHTML = "Dólar Americano";
        currencyImage.src = "./assets/Dólar.png";
    }
    if (typesOfCurrenciesToConvert.value === "EUR") {
        currencyName.innerHTML = "Euro";
        currencyImage.src = "./assets/Euro.png";
    }
    if (typesOfCurrenciesToConvert.value === "BTC") {
        currencyName.innerHTML = "Bitcoin";
        currencyImage.src = "./assets/Bitcoin.png";
    }
    if (typesOfCurrenciesToConvert.value === "GBP") {
        currencyName.innerHTML = "Libra Esterlina";
        currencyImage.src = "./assets/Libra.png";
    }
    if (typesOfCurrenciesToConvert.value === "BRL") {
        currencyName.innerHTML = "Real Brasileiro";
        currencyImage.src = "./assets/Real.png";
    }

    convertValue();
}

CurrencyTypesConverted.addEventListener("change", changeCurrency);
typesOfCurrenciesToConvert.addEventListener("change", changeCurrencyTypesToConvert);
convertButton.addEventListener("click", convertValue);
