# Multiselect Component Test Task

## Description

This project implements a reusable React component `Multiselect` that provides a multiselect dropdown functionality.  
The component allows users to select multiple options, search within options, and manage the selected values.

## Requirements

- React component `Multiselect`.
- Props:
  - `options` (array): list of available options, each with `label` and `value`.
  - `selectedOptions` (array): array of currently selected values.
  - `onSelectionChange` (function): callback that returns the updated list of selected values.
  - `placeholder` (string, optional): placeholder text for the input field.
- Features:
  - Select/deselect multiple options.
  - Search functionality.
  - Display selected values above the dropdown.
  - Remove a specific option or clear all selections.
- Data source: https://timeapi.io/api/timezone/availabletimezones

## Setup and Run

1. Clone the repository and navigate into the project folder.
2. Install dependencies with `npm install`.
3. Start the development server with `npm run dev`.
4. Open the application in your browser at `http://localhost:5173`.

## Project Structure

- `src/components/Multiselect.tsx` — the Multiselect component implementation
- `src/App.tsx` — example usage of the component
- `src/main.tsx` — application entry point

## Technologies Used

- React with TypeScript
- Vite for bundling and development
- Fetch API to load external data
- Tailwind CSS for styling

## Example Usage

```tsx
<Multiselect
  options={options}
  selectedOptions={selected}
  onSelectionChange={setSelected}
  placeholder="Select timezones"
/>
```
# multiselect
