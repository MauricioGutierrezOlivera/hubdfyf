import { parseShoeProductDetails } from './sales.service';

describe('parseShoeProductDetails', () => {
  it('parses standard Shopify shoe titles into Estilo, Modelo and Color', () => {
    expect(
      parseShoeProductDetails({
        name: 'Bailarina  Gladiolo  black',
        style: 'General',
        color: null,
      }),
    ).toEqual({
      style: 'Bailarina',
      model: 'Gladiolo',
      color: 'Black',
    });

    expect(
      parseShoeProductDetails({
        name: 'Sandalia  Flor de Pascua Argento',
        style: 'Sandalia',
        color: null,
      }),
    ).toEqual({
      style: 'Sandalia',
      model: 'Flor de Pascua',
      color: 'Argento',
    });
  });

  it('preserves Roman numerals in model names and normalizes style labels', () => {
    expect(
      parseShoeProductDetails({
        name: 'tacon IX COPERNICO',
        style: 'Calzado',
        color: null,
      }),
    ).toEqual({
      style: 'Tacón',
      model: 'IX',
      color: 'Copernico',
    });

    expect(
      parseShoeProductDetails({
        name: 'Bailarina XV PLATA',
        style: 'Bailarina',
        color: null,
      }),
    ).toEqual({
      style: 'Bailarina',
      model: 'XV',
      color: 'Plata',
    });
  });

  it('handles multi-word colors and parenthetical suffixes', () => {
    expect(
      parseShoeProductDetails({
        name: 'Bailarina Greco Make Up (Incluye plantilla extra)',
        style: 'Bailarina',
        color: null,
      }),
    ).toEqual({
      style: 'Bailarina',
      model: 'Greco',
      color: 'Make Up',
    });
  });

  it('uses explicit product.color and import metadata when available without duplicating color', () => {
    expect(
      parseShoeProductDetails({
        name: 'Bailarina Amatista Turquesa',
        style: 'Bailarina',
        color: 'Turquesa',
      }),
    ).toEqual({
      style: 'Bailarina',
      model: 'Amatista',
      color: 'Turquesa',
    });

    expect(
      parseShoeProductDetails(
        {
          name: 'Amatista Turquesa',
          style: 'General',
          color: null,
        },
        {
          style: 'Bailarina',
          model: null,
          color: null,
        },
      ),
    ).toEqual({
      style: 'Bailarina',
      model: 'Amatista',
      color: 'Turquesa',
    });
  });
});

