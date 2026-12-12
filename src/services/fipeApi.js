const API_URL = "https://fipe.parallelum.com.br/api/v2";

const vehicleTypes = {
  carros: "cars",
  motos: "motorcycles",
  caminhoes: "trucks",
};

async function request(path, signal) {
  const response = await fetch(`${API_URL}${path}`, { signal });
  if (!response.ok) {
    if (response.status === 429) {
      throw new Error(
        "O limite diário da consulta pública FIPE foi atingido. Tente novamente mais tarde.",
      );
    }
    if (response.status === 404) {
      throw new Error("A FIPE não encontrou dados para esta combinação.");
    }
    throw new Error("Não foi possível acessar a FIPE neste momento.");
  }
  return response.json();
}

export const getBrands = (category, signal) =>
  request(`/${vehicleTypes[category]}/brands`, signal).then(normalizeOptions);

export const getModels = async (category, brandId, signal) => {
  const data = await request(
    `/${vehicleTypes[category]}/brands/${brandId}/models`,
    signal,
  );
  return normalizeOptions(data);
};

export const getYears = (category, brandId, modelId, signal) =>
  request(
    `/${vehicleTypes[category]}/brands/${brandId}/models/${modelId}/years`,
    signal,
  ).then(normalizeOptions);

export const getVehicleValue = (
  category,
  brandId,
  modelId,
  yearId,
  signal,
) =>
  request(
    `/${vehicleTypes[category]}/brands/${brandId}/models/${modelId}/years/${yearId}`,
    signal,
  ).then(normalizeVehicle);

export async function findVehicleReference(car, signal) {
  const brands = await getBrands("carros", signal);
  const brand = brands.find(
    (item) => normalize(item.nome) === normalize(car.brand),
  );
  if (!brand) {
    throw new Error("A marca deste veículo não foi localizada na FIPE.");
  }

  const models = await getModels("carros", brand.codigo, signal);
  const model = findClosestModel(models, car.fipeQuery || car.model);
  if (!model) {
    throw new Error("Não foi encontrada uma versão FIPE compatível.");
  }

  const years = await getYears("carros", brand.codigo, model.codigo, signal);
  const yearPrefix = `${car.modelYear || car.year}-`;
  const compatibleYears = years.filter((item) =>
    String(item.codigo).startsWith(yearPrefix),
  );
  const year =
    compatibleYears.find((item) =>
      normalize(item.nome).includes(normalize(car.fuel)),
    ) || compatibleYears[0];

  if (!year) {
    throw new Error("A FIPE não possui referência para o ano deste veículo.");
  }

  return getVehicleValue(
    "carros",
    brand.codigo,
    model.codigo,
    year.codigo,
    signal,
  );
}

function normalizeOptions(items) {
  return items.map((item) => ({ codigo: item.code, nome: item.name }));
}

function normalizeVehicle(data) {
  return {
    Marca: data.brand,
    Modelo: data.model,
    AnoModelo: data.modelYear,
    Combustivel: data.fuel,
    Valor: data.price,
    CodigoFipe: data.codeFipe,
    MesReferencia: data.referenceMonth,
  };
}

function normalize(value = "") {
  return value
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function findClosestModel(models, query) {
  const ignored = new Set([
    "amg",
    "line",
    "sport",
    "sportback",
    "dynamic",
    "luxury",
    "recharge",
    "msport",
  ]);
  const tokens = normalize(query)
    .split(" ")
    .filter((token) => token.length > 1 && !ignored.has(token));

  const ranked = models
    .map((model) => {
      const candidate = normalize(model.nome);
      const matches = tokens.filter((token) => candidate.includes(token));
      return { model, score: matches.length / Math.max(tokens.length, 1) };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score);

  return ranked[0]?.model;
}
