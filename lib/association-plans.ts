// Marketing snapshot of POK migrations 20261201123300 and 20261201123400.
// Update whenever the published plan catalogue changes; actual checkout is authoritative.
export const associationPlans = [
  {
    "code": "free",
    "name": "Free",
    "monthly": 0,
    "animals": 1000,
    "breeders": 75,
    "storage": 524288000,
    "documents": 100,
    "office": 2,
    "templates": 4,
    "review": false
  },
  {
    "code": "start",
    "name": "Start",
    "monthly": 99,
    "animals": 10000,
    "breeders": 100,
    "storage": 5368709120,
    "documents": 600,
    "office": 3,
    "templates": 10,
    "review": false
  },
  {
    "code": "standard",
    "name": "Standard",
    "monthly": 199,
    "animals": 50000,
    "breeders": 500,
    "storage": 16106127360,
    "documents": 600,
    "office": 3,
    "templates": 10,
    "review": false
  },
  {
    "code": "plus",
    "name": "Plus",
    "monthly": 349,
    "animals": 250000,
    "breeders": 2500,
    "storage": 53687091200,
    "documents": 2000,
    "office": 10,
    "templates": 25,
    "review": true
  },
  {
    "code": "pro",
    "name": "Pro",
    "monthly": 599,
    "animals": 1000000,
    "breeders": 10000,
    "storage": 107374182400,
    "documents": 6000,
    "office": 25,
    "templates": 60,
    "review": true
  }
] as const;
