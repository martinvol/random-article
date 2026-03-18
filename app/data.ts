export interface Article {
  title: string;
  city: string;
  date: string;
  summary: string;
  body: string;
  trainingData: {
    model_id: string;
    dataset: string;
    parameters: {
      learning_rate: number;
      epochs: number;
      batch_size: number;
      optimizer: string;
      loss_function: string;
    };
    metrics: {
      accuracy: number;
      f1_score: number;
      precision: number;
      recall: number;
      mae: number;
    };
    features: string[];
    output_labels: string[];
  };
  privateTrainingData: {
    private_model_id: string;
    owner: string;
    access_level: string;
    encryption: string;
    dataset: string;
    data_retention_days: number;
    parameters: {
      learning_rate: number;
      epochs: number;
      batch_size: number;
      optimizer: string;
      differential_privacy: {
        enabled: boolean;
        epsilon: number;
        delta: number;
      };
    };
    metrics: {
      accuracy: number;
      f1_score: number;
      precision: number;
      recall: number;
      mae: number;
    };
    compliance: string[];
  };
  stats: { label: string; value: string }[];
  ads: {
    sponsored: { headline: string; description: string; cta: string; brand: string };
    banner: { headline: string; description: string; cta: string; brand: string };
  };
}

export const articles: Article[] = [
  {
    title: "Real-Time Traffic Congestion in Los Angeles",
    city: "Los Angeles",
    date: "March 18, 2026",
    summary:
      "An analysis of traffic congestion patterns across major LA corridors, including peak-hour throughput, average delays, and incident frequency.",
    body: `The I-405 corridor recorded an average speed of 18 mph during morning rush (7–9 AM), with the Sepulveda Pass bottleneck contributing to 42-minute average delays for northbound commuters. The I-10 westbound saw 31% higher volume than capacity between 5–7 PM, causing cascading slowdowns through downtown interchanges.\n\nMetro ridership on the E Line increased 12% year-over-year, correlating with a measurable 4% reduction in parallel surface-street congestion on Exposition Blvd. Meanwhile, the 101 Hollywood Freeway logged 7 major incidents this week alone, each adding an estimated 22 minutes of delay to downstream traffic.\n\nThe city's adaptive signal control system (ATSAC) covers 4,500 intersections and reduced arterial travel time by an estimated 13% in its coverage zones. However, corridors outside ATSAC coverage—particularly in the San Fernando Valley—saw congestion worsen by 8% compared to last quarter.`,
    trainingData: {
      model_id: "traffic-la-v3.2",
      dataset: "la_dot_traffic_sensors_2024_2026",
      parameters: {
        learning_rate: 0.0003,
        epochs: 120,
        batch_size: 256,
        optimizer: "AdamW",
        loss_function: "HuberLoss",
      },
      metrics: {
        accuracy: 0.91,
        f1_score: 0.88,
        precision: 0.9,
        recall: 0.86,
        mae: 3.7,
      },
      features: [
        "time_of_day",
        "day_of_week",
        "sensor_speed",
        "sensor_volume",
        "incident_flag",
        "weather_code",
        "event_proximity",
      ],
      output_labels: [
        "congestion_level",
        "estimated_delay_minutes",
        "suggested_route",
      ],
    },
    privateTrainingData: {
      private_model_id: "priv-traffic-la-v3.2",
      owner: "la-dot-analytics",
      access_level: "restricted",
      encryption: "AES-256-GCM",
      dataset: "la_dot_restricted_sensors_2024_2026",
      data_retention_days: 90,
      parameters: {
        learning_rate: 0.0003,
        epochs: 150,
        batch_size: 128,
        optimizer: "AdamW",
        differential_privacy: { enabled: true, epsilon: 1.1, delta: 1e-5 },
      },
      metrics: {
        accuracy: 0.89,
        f1_score: 0.86,
        precision: 0.88,
        recall: 0.84,
        mae: 4.1,
      },
      compliance: ["CCPA", "SOC2-Type-II", "HIPAA-Adjacent"],
    },
    stats: [
      { label: "Avg Delay (I-405)", value: "42 min" },
      { label: "Incidents (101 Fwy)", value: "7 / week" },
      { label: "Metro E Line Growth", value: "+12% YoY" },
      { label: "ATSAC Intersections", value: "4,500" },
    ],
    ads: {
      sponsored: {
        headline: "Waze Carpool — Skip the I-405 Gridlock",
        description: "Join 23,000+ LA commuters saving an average of 28 minutes per trip by sharing rides through the Sepulveda Pass. Real-time matching, HOV lane access, and split gas costs.",
        cta: "Try Waze Carpool Free for 30 Days",
        brand: "Waze",
      },
      banner: {
        headline: "TomTom Traffic APIs for Enterprise",
        description: "Power your fleet management with real-time congestion data covering 4,500+ LA intersections. 99.7% uptime SLA.",
        cta: "Request a Demo",
        brand: "TomTom",
      },
    },
  },
  {
    title: "Air Quality Index Trends in Delhi NCR",
    city: "Delhi",
    date: "March 17, 2026",
    summary:
      "Monitoring stations across Delhi NCR report severe AQI spikes correlated with crop burning season, construction dust, and vehicular emissions.",
    body: `Delhi's average AQI hit 387 ("Severe") during the first week of November 2025, driven primarily by PM2.5 concentrations averaging 248 µg/m³—nearly 10x the WHO guideline of 25 µg/m³. Satellite imagery confirmed 3,214 active crop-burning fires in Punjab and Haryana during the same period.\n\nThe Anand Vihar monitoring station recorded the worst readings at AQI 471, while the relatively greener Lodhi Road area logged AQI 312. Vehicular emissions contributed an estimated 28% of PM2.5 in the transport-heavy Connaught Place zone.\n\nThe Graded Response Action Plan (GRAP) Stage IV was invoked, banning construction, restricting truck entry, and mandating 50% work-from-home for government offices. Early data suggests these measures reduced PM2.5 by roughly 15% within 72 hours, though levels remained in the "Very Poor" category.`,
    trainingData: {
      model_id: "aqi-delhi-v2.8",
      dataset: "cpcb_delhi_ncr_aqi_2020_2026",
      parameters: {
        learning_rate: 0.0005,
        epochs: 200,
        batch_size: 128,
        optimizer: "Adam",
        loss_function: "MSELoss",
      },
      metrics: {
        accuracy: 0.87,
        f1_score: 0.84,
        precision: 0.86,
        recall: 0.82,
        mae: 18.3,
      },
      features: [
        "pm25",
        "pm10",
        "no2",
        "so2",
        "co",
        "o3",
        "wind_speed",
        "wind_direction",
        "temperature",
        "humidity",
        "fire_count_satellite",
      ],
      output_labels: ["aqi_next_24h", "aqi_category", "health_advisory_level"],
    },
    privateTrainingData: {
      private_model_id: "priv-aqi-delhi-v2.8",
      owner: "cpcb-research-division",
      access_level: "government-only",
      encryption: "AES-256-GCM",
      dataset: "cpcb_restricted_granular_2020_2026",
      data_retention_days: 365,
      parameters: {
        learning_rate: 0.0005,
        epochs: 250,
        batch_size: 64,
        optimizer: "Adam",
        differential_privacy: { enabled: true, epsilon: 0.8, delta: 1e-6 },
      },
      metrics: {
        accuracy: 0.85,
        f1_score: 0.82,
        precision: 0.84,
        recall: 0.8,
        mae: 20.1,
      },
      compliance: ["India-IT-Act-2000", "GDPR-Equivalent", "ISO-27001"],
    },
    stats: [
      { label: "Peak AQI (Anand Vihar)", value: "471" },
      { label: "PM2.5 Avg", value: "248 µg/m³" },
      { label: "Crop Fires Detected", value: "3,214" },
      { label: "GRAP Reduction", value: "~15%" },
    ],
    ads: {
      sponsored: {
        headline: "IQAir AirVisual Pro — Know What You Breathe",
        description: "Hospital-grade PM2.5 sensor with real-time AQI display. Trusted by 50,000+ households across Delhi NCR. Connects to your smart home and sends alerts when AQI exceeds safe thresholds.",
        cta: "Shop Now — 20% Off This Week",
        brand: "IQAir",
      },
      banner: {
        headline: "Blueair HealthProtect 7770i Air Purifier",
        description: "Filters 99.97% of PM2.5, dust, and allergens. Covers rooms up to 620 sq ft. Ideal for Delhi's severe air quality days.",
        cta: "View on Amazon",
        brand: "Blueair",
      },
    },
  },
  {
    title: "Public Transit Ridership Surge in Tokyo",
    city: "Tokyo",
    date: "March 16, 2026",
    summary:
      "Tokyo Metro and JR East report record post-pandemic ridership numbers, with key lines exceeding 190% capacity during peak hours.",
    body: `The Tozai Line—Tokyo's most congested—recorded a peak congestion rate of 193% between Kiba and Monzen-Nakacho stations during the 8:00–8:30 AM window. JR East's Chuo Rapid Line followed at 187%, with Shinjuku Station processing an average of 3.6 million passengers daily.\n\nPost-pandemic recovery has been uneven: commuter lines have reached 97% of 2019 levels, while tourism-heavy lines like the Ginza Line surpassed pre-pandemic ridership by 8%, fueled by record inbound tourism (36.8 million visitors in 2025).\n\nJR East's dynamic pricing pilot on the Yamanote Line—offering 20% fare discounts for off-peak travel—shifted an estimated 6% of morning rush passengers to the 6:00–7:00 AM window. Tokyo Metro is considering a similar scheme for the Marunouchi Line starting Q3 2026.`,
    trainingData: {
      model_id: "transit-tokyo-v4.1",
      dataset: "jr_east_metro_ridership_2019_2026",
      parameters: {
        learning_rate: 0.0002,
        epochs: 180,
        batch_size: 512,
        optimizer: "AdamW",
        loss_function: "SmoothL1Loss",
      },
      metrics: {
        accuracy: 0.93,
        f1_score: 0.91,
        precision: 0.92,
        recall: 0.9,
        mae: 2.1,
      },
      features: [
        "station_id",
        "line_id",
        "time_slot",
        "day_type",
        "weather",
        "holiday_flag",
        "event_nearby",
        "tourism_index",
      ],
      output_labels: [
        "passenger_count",
        "congestion_rate_pct",
        "delay_probability",
      ],
    },
    privateTrainingData: {
      private_model_id: "priv-transit-tokyo-v4.1",
      owner: "jr-east-data-lab",
      access_level: "internal",
      encryption: "AES-256-GCM",
      dataset: "jr_east_ic_card_anonymized_2019_2026",
      data_retention_days: 180,
      parameters: {
        learning_rate: 0.0002,
        epochs: 200,
        batch_size: 256,
        optimizer: "AdamW",
        differential_privacy: { enabled: true, epsilon: 1.0, delta: 1e-5 },
      },
      metrics: {
        accuracy: 0.92,
        f1_score: 0.9,
        precision: 0.91,
        recall: 0.89,
        mae: 2.4,
      },
      compliance: ["APPI", "ISO-27001", "JIS-Q-15001"],
    },
    stats: [
      { label: "Tozai Line Peak", value: "193%" },
      { label: "Shinjuku Daily Pax", value: "3.6M" },
      { label: "Inbound Tourists (2025)", value: "36.8M" },
      { label: "Off-Peak Shift", value: "6%" },
    ],
    ads: {
      sponsored: {
        headline: "Suica Mobile — Your Commute, One Tap Away",
        description: "Load your Suica directly on your phone. Skip ticket machines, breeze through gates at 3.6M-passenger Shinjuku Station. Auto-reload, expense tracking, and tourist-friendly English setup.",
        cta: "Download the App Free",
        brand: "JR East (Suica)",
      },
      banner: {
        headline: "Japan Rail Pass — 7 Days Unlimited",
        description: "Unlimited rides on JR lines nationwide including the Yamanote and Chuo Rapid. Perfect for the 36.8M tourists visiting Japan this year.",
        cta: "Buy Your Pass Online",
        brand: "Japan Rail Pass",
      },
    },
  },
  {
    title: "Water Reservoir Levels Across São Paulo",
    city: "São Paulo",
    date: "March 15, 2026",
    summary:
      "Sabesp reports Cantareira system at 42% capacity despite above-average rainfall, raising concerns ahead of the dry season starting in May.",
    body: `The Cantareira reservoir system, which supplies water to 7.5 million people in Greater São Paulo, stood at 42.3% capacity as of March 14—down from 58.1% at the same point last year. Despite February rainfall of 262mm (18% above the 30-year average), reservoir inflows underperformed due to degraded watershed absorption from ongoing deforestation in upstream catchment areas.\n\nThe Alto Tietê system fared worse at 37.8% capacity, while the Guarapiranga system remained relatively stable at 61.2% thanks to localized storm activity. Sabesp's total treated water distribution reached 68.4 m³/s against a demand of 71.2 m³/s, leaving a 3.9% deficit covered by emergency groundwater extraction.\n\nSabesp has accelerated its São Lourenço interconnection project, expected to add 4.7 m³/s of supply by Q4 2026. Water rationing remains officially off the table, but internal documents suggest contingency plans have been updated for the first time since the 2014–2015 crisis.`,
    trainingData: {
      model_id: "water-sp-v2.5",
      dataset: "sabesp_reservoir_hydrology_2010_2026",
      parameters: {
        learning_rate: 0.0004,
        epochs: 160,
        batch_size: 64,
        optimizer: "Adam",
        loss_function: "MSELoss",
      },
      metrics: {
        accuracy: 0.88,
        f1_score: 0.85,
        precision: 0.87,
        recall: 0.83,
        mae: 2.8,
      },
      features: [
        "rainfall_mm",
        "inflow_m3s",
        "outflow_m3s",
        "evaporation_rate",
        "soil_moisture",
        "ndvi_watershed",
        "temperature",
        "demand_m3s",
      ],
      output_labels: [
        "reservoir_pct_7d",
        "reservoir_pct_30d",
        "rationing_risk_score",
      ],
    },
    privateTrainingData: {
      private_model_id: "priv-water-sp-v2.5",
      owner: "sabesp-planning",
      access_level: "confidential",
      encryption: "AES-256-GCM",
      dataset: "sabesp_internal_hydrology_2010_2026",
      data_retention_days: 730,
      parameters: {
        learning_rate: 0.0004,
        epochs: 200,
        batch_size: 32,
        optimizer: "Adam",
        differential_privacy: { enabled: true, epsilon: 0.9, delta: 1e-6 },
      },
      metrics: {
        accuracy: 0.86,
        f1_score: 0.83,
        precision: 0.85,
        recall: 0.81,
        mae: 3.2,
      },
      compliance: ["LGPD", "ISO-27001", "ANA-Resolution-2080"],
    },
    stats: [
      { label: "Cantareira Level", value: "42.3%" },
      { label: "Feb Rainfall", value: "262mm" },
      { label: "Supply Deficit", value: "3.9%" },
      { label: "New Capacity (Q4)", value: "+4.7 m³/s" },
    ],
    ads: {
      sponsored: {
        headline: "Watergen GEN-M — Drinking Water From Air",
        description: "Generate up to 800 liters of clean drinking water per day from atmospheric humidity. Deployed in 80+ countries. Ideal for municipalities facing reservoir shortfalls like São Paulo's 3.9% supply deficit.",
        cta: "Request a Municipal Quote",
        brand: "Watergen",
      },
      banner: {
        headline: "LifeStraw Home Water Filter Pitcher",
        description: "Removes 99.999% of bacteria and parasites. No electricity needed. Trusted by 4M+ households in water-stressed regions across Latin America.",
        cta: "Shop on Amazon",
        brand: "LifeStraw",
      },
    },
  },
];
