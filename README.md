# @cglabs-dev/contracts

Shared **public types** for CGLabs providers (dev/pro).  
No secrets, no JWT/JWKS logic — only interfaces both sides must implement.

## Install
```sh
pnpm add @cglabs-dev/contracts
```

## Usage
```ts
import type { Provider, ProviderInfo, FlowStats } from "@cglabs-dev/contracts";
```

## Notes

- Keep this package **public and stable**.
- Any licensing/security lives in `@cglabs/core-pro` (private), not here.


**`LICENSE`** (MIT — short placeholder)
```text
MIT License
Copyright (c) 2025 CGLabs

Permission is hereby granted, free of charge, to any person obtaining a copy
...
```

## One-time repo setup
```sh
# create public repo
gh repo create cglabs-dev/contracts --public \
  --description "Shared contracts & types for CGLabs core providers"

# scaffold
mkdir -p contracts/src
cd contracts
# add files above…

pnpm install
pnpm run build
git add .
git commit -m "chore(contracts): initial public contracts"
git branch -M main
git remote add origin git@github.com:cglabs-dev/contracts.git
git push -u origin main

```