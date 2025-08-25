# **App Name**: RetailSim

## Core Features:

- Data Configuration Dashboard: Dashboard to configure the parameters for generating the retail datasets, including: Time range settings, store network configuration, product catalog and customer behavior settings.
- Store Network Configuration: UI elements for store network config. Pie chart editor for urban/suburban/rural distribution, table editor for store formats with sliders for count and size ranges and Map interface for geographic distribution with a drag-and-drop cluster assignment option.
- Product Catalog Configuration: Hierarchy tree view for category management. Percentage sliders for category distribution, toggle switches for product attributes and brand distribution pie chart with editable segments.
- Customer Behavior Configuration: Customer segment editor with percentage allocation, Range sliders for basket size and multi-select for visit frequency patterns
- Pattern Editor: A UI view that allows drag-and-drop timeline for creating complex multi-pattern scenarios, store cluster mapper, and product category tree with impact multipliers.
- Data Download Configuration: A download configuration screen where the end user specifies the requested configuration including aggregation type (daily, weekly, etc.) and which features to include in the data output.
- External Event Suggester: In cases where external factor configuration involves location-based weather events, this tool will suggest what events make sense at certain times of the year and auto-configure them.

## Style Guidelines:

- Primary color: A vibrant blue (#29ABE2) to convey reliability and innovation, reflecting the data-driven nature of the application. DO NOT SUGGEST TEAL.
- Background color: A light, desaturated blue (#E0F7FA) to provide a clean, professional backdrop that doesn't distract from the data.
- Accent color: An analogous, brighter blue (#3F51B5) for interactive elements and highlights, drawing user attention to key controls and information.
- Body and headline font: 'Inter' (sans-serif) for a modern, machined, objective, neutral look. Suitable for both headlines and body text, providing excellent readability across the interface.
- Use clean, line-based icons to represent different data types, configuration options, and actions. Consistent iconography to guide users intuitively.
- Dashboard layout that divides settings logically. Use cards or panels for each data domain like time settings, store config, product catalog and customer behavior.
- Subtle transitions when applying rules to ensure data changes happen in a non-jarring fashion. Animations should only occur on the application of configurations.