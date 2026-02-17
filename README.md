# SPFx Fast-Serve Sample

This repository demonstrates how to configure spfx-fast-serve in a SharePoint Framework (SPFx) WebPart to dramatically improve local development speed.

## Why Fast-Serve?

Default `gulp serve` runs the full SPFx pipeline and can become slow in medium or large projects.

spfx-fast-serve enables:

- Incremental builds
- Webpack dev server
- Faster rebuild times
- Better React development experience

## Setup

1. Install dependencies:
   npm install

2. Start development server:
   npm run serve

## Scripts

npm run serve        -> fast-serve
npm run build        -> gulp bundle
npm run clean        -> gulp clean

Important:
Use the official SPFx pipeline for production builds.
Fast-serve is for development only.

Author: Fred Dale
