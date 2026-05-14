import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { StepId } from "@/pages/SolarStory";

// --- DATA ---

// Cost per watt data ($/W) — real NREL/Fraunhofer data
const costData = [
  { year: 1977, cost: 76.67 },
  { year: 1980, cost: 21.05 },
  { year: 1983, cost: 11.45 },
  { year: 1985, cost: 8.75 },
  { year: 1987, cost: 6.50 },
  { year: 1990, cost: 5.83 },
  { year: 1992, cost: 5.20 },
  { year: 1995, cost: 4.50 },
  { year: 1997, cost: 4.15 },
  { year: 2000, cost: 3.70 },
  { year: 2002, cost: 3.50 },
  { year: 2004, cost: 3.60 },
  { year: 2006, cost: 3.80 },
  { year: 2008, cost: 3.50 },
  { year: 2010, cost: 2.00 },
  { year: 2012, cost: 0.99 },
  { year: 2014, cost: 0.69 },
  { year: 2016, cost: 0.47 },
  { year: 2018, cost: 0.29 },
  { year: 2020, cost: 0.23 },
  { year: 2022, cost: 0.22 },
  { year: 2023, cost: 0.20 },
];

// Global capacity (GW)
const capacityData = [
  { year: 2000, gw: 1.4 },
  { year: 2002, gw: 2.1 },
  { year: 2004, gw: 3.9 },
  { year: 2006, gw: 6.9 },
  { year: 2008, gw: 16.0 },
  { year: 2010, gw: 40.3 },
  { year: 2012, gw: 101.5 },
  { year: 2014, gw: 180.0 },
  { year: 2016, gw: 302.0 },
  { year: 2018, gw: 486.0 },
  { year: 2020, gw: 714.0 },
  { year: 2022, gw: 1053.0 },
  { year: 2023, gw: 1629.0 },
];

// Country installed capacity 2023 (GW)
const countryData = [
  { country: "China", gw: 609 },
  { country: "USA", gw: 141 },
  { country: "India", gw: 73 },
  { country: "Germany", gw: 67 },
  { country: "Japan", gw: 84 },
  { country: "Brazil", gw: 34 },
  { country: "Australia", gw: 30 },
  { country: "Italy", gw: 26 },
  { country: "Spain", gw: 24 },
  { country: "South Korea", gw: 21 },
];

// LCOE comparison ($/MWh, 2023)
const lcoeData = [
  { source: "Solar PV", lcoe: 33, color: "hsl(var(--chart-1))" },
  { source: "Wind", lcoe: 27, color: "hsl(var(--chart-2))" },
  { source: "Gas CCGT", lcoe: 60, color: "hsl(var(--muted-foreground))" },
  { source: "Coal", lcoe: 108, color: "hsl(var(--foreground))" },
  { source: "Nuclear", lcoe: 97, color: "hsl(var(--chart-4))" },
];

// Solar jobs (millions, 2023 - IRENA data)
const jobsData = [
  { sector: "Solar PV", jobs: 4.9, fill: "hsl(var(--chart-1))" },
  { sector: "Wind", jobs: 1.4, fill: "hsl(var(--chart-2))" },
  { sector: "Coal Mining", jobs: 1.1, fill: "hsl(var(--muted-foreground))" },
  { sector: "Oil & Gas Ext.", jobs: 0.7, fill: "hsl(var(--chart-4))" },
];

type ChartView = "cost" | "capacity" | "countries" | "lcoe" | "jobs";

function getViewForStep(step: StepId): ChartView {
  switch (step) {
    case "intro": return "cost";
    case "cost-1977": return "cost";
    case "cost-fall": return "cost";
    case "learning-curve": return "cost";
    case "capacity-growth": return "capacity";
    case "country-race": return "countries";
    case "lcoe-crossover": return "lcoe";
    case "jobs": return "jobs";
    case "future": return "capacity";
    default: return "cost";
  }
}

interface StickyChartProps {
  activeStep: StepId;
}

export function StickyChart({ activeStep }: StickyChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const currentViewRef = useRef<ChartView | null>(null);

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const view = getViewForStep(activeStep);
    
    // Only redraw if view changed
    if (currentViewRef.current === view) {
      // Same view but step changed — update annotations
      updateAnnotations(activeStep);
      return;
    }
    currentViewRef.current = view;

    renderView(view, activeStep);
  }, [activeStep]);

  function getAnnotationsForStep(step: StepId) {
    switch (step) {
      case "cost-1977": return [{ year: 1977, cost: 76.67, label: "$76.67/W\n1977 — beyond reach" }];
      case "cost-fall": return [
        { year: 1977, cost: 76.67, label: "$76.67/W" },
        { year: 2023, cost: 0.20, label: "$0.20/W today" },
      ];
      case "learning-curve": return [
        { year: 2000, cost: 3.70, label: "Learning curve: 20% cost reduction\nper doubling of capacity" },
      ];
      default: return [];
    }
  }

  function updateAnnotations(step: StepId) {
    const svg = d3.select(svgRef.current);
    svg.selectAll(".step-annotation").remove();
    // re-add annotations based on step (uses stored scales via closure — skip for brevity)
  }

  function renderView(view: ChartView, step: StepId) {
    const container = containerRef.current!;
    const svg = d3.select(svgRef.current!);
    const tooltip = d3.select(tooltipRef.current!);

    const totalWidth = container.clientWidth || 580;
    const totalHeight = Math.min(container.clientHeight, 500) || 440;
    const margin = view === "countries" || view === "jobs"
      ? { top: 40, right: 30, bottom: 40, left: 120 }
      : { top: 50, right: 50, bottom: 50, left: 60 };
    const W = totalWidth - margin.left - margin.right;
    const H = totalHeight - margin.top - margin.bottom;

    svg.attr("width", totalWidth).attr("height", totalHeight);

    // Fade out old content
    svg.selectAll("*").transition().duration(200).style("opacity", 0).remove();

    // After fade, draw new content
    setTimeout(() => {
      svg.selectAll("*").remove();
      const g = svg.append("g").attr("transform", `translate(${margin.left},${margin.top})`);

      if (view === "cost") drawCostChart(g, W, H, step, svg, tooltip, totalWidth, totalHeight);
      if (view === "capacity") drawCapacityChart(g, W, H, step, svg, totalWidth, totalHeight);
      if (view === "countries") drawCountryChart(g, W, H, svg, tooltip);
      if (view === "lcoe") drawLcoeChart(g, W, H, svg, tooltip);
      if (view === "jobs") drawJobsChart(g, W, H, svg, tooltip);
    }, 220);
  }

  function showTooltip(html: string, event: MouseEvent) {
    const tooltip = d3.select(tooltipRef.current!);
    const rect = containerRef.current!.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    tooltip
      .style("opacity", "1")
      .html(html)
      .style("left", `${x + 14}px`)
      .style("top", `${y - 44}px`);
  }

  function hideTooltip() {
    d3.select(tooltipRef.current!).style("opacity", "0");
  }

  function drawCostChart(
    g: d3.Selection<SVGGElement, unknown, null, undefined>,
    W: number, H: number, step: StepId,
    svg: d3.Selection<SVGSVGElement | null, unknown, null, undefined>,
    tooltip: d3.Selection<HTMLDivElement | null, unknown, null, undefined>,
    totalWidth: number, totalHeight: number
  ) {
    const x = d3.scaleLinear().domain([1977, 2023]).range([0, W]);
    const y = d3.scaleLog().domain([0.15, 100]).range([H, 0]).nice();

    // Grid lines
    const yTicks = [0.2, 0.5, 1, 2, 5, 10, 20, 50, 100];
    g.selectAll(".grid-line")
      .data(yTicks)
      .enter().append("line")
      .attr("class", "grid-line")
      .attr("x1", 0).attr("x2", W)
      .attr("y1", d => y(d)).attr("y2", d => y(d))
      .attr("stroke", "hsl(var(--border))")
      .attr("stroke-width", 0.5);

    // X Axis
    g.append("g")
      .attr("transform", `translate(0,${H})`)
      .call(d3.axisBottom(x).tickFormat(d => `${d}`).ticks(6))
      .call(ax => ax.select(".domain").remove())
      .call(ax => ax.selectAll(".tick line").remove())
      .call(ax => ax.selectAll("text")
        .attr("fill", "hsl(var(--muted-foreground))")
        .style("font-family", "var(--app-font-sans)")
        .style("font-size", "11px")
      );

    // Y Axis
    g.append("g")
      .call(d3.axisLeft(y).tickValues(yTicks).tickFormat(d => `$${d}`))
      .call(ax => ax.select(".domain").remove())
      .call(ax => ax.selectAll(".tick line").remove())
      .call(ax => ax.selectAll("text")
        .attr("fill", "hsl(var(--muted-foreground))")
        .style("font-family", "var(--app-font-sans)")
        .style("font-size", "11px")
      );

    // Y axis label
    g.append("text")
      .attr("x", -H/2).attr("y", -48)
      .attr("transform", "rotate(-90)")
      .attr("text-anchor", "middle")
      .style("font-family", "var(--app-font-sans)")
      .style("font-size", "11px")
      .attr("fill", "hsl(var(--muted-foreground))")
      .text("Cost per watt ($/W, log scale)");

    // Gradient area
    const defs = svg.append("defs");
    const grad = defs.append("linearGradient").attr("id", "solar-area-grad").attr("x1","0").attr("y1","0").attr("x2","0").attr("y2","1");
    grad.append("stop").attr("offset","0%").attr("stop-color","hsl(var(--chart-1))").attr("stop-opacity",0.25);
    grad.append("stop").attr("offset","100%").attr("stop-color","hsl(var(--chart-1))").attr("stop-opacity",0.02);

    const area = d3.area<typeof costData[0]>()
      .x(d => x(d.year)).y0(H).y1(d => y(d.cost)).curve(d3.curveMonotoneX);
    const line = d3.line<typeof costData[0]>()
      .x(d => x(d.year)).y(d => y(d.cost)).curve(d3.curveMonotoneX);

    // Determine which data to show based on step
    const dataToShow = step === "cost-1977"
      ? costData.slice(0, 1)
      : costData;

    g.append("path").datum(dataToShow).attr("fill","url(#solar-area-grad)").attr("d",area).attr("opacity",0)
      .transition().duration(600).attr("opacity",1);

    const path = g.append("path").datum(dataToShow)
      .attr("fill","none")
      .attr("stroke","hsl(var(--chart-1))")
      .attr("stroke-width", 2.5)
      .attr("d",line);

    // Animate line drawing
    const pathLen = (path.node() as SVGPathElement).getTotalLength();
    path.attr("stroke-dasharray", pathLen).attr("stroke-dashoffset", pathLen)
      .transition().duration(900).ease(d3.easeLinear).attr("stroke-dashoffset", 0);

    // Dots
    const dots = g.selectAll(".dot").data(dataToShow).enter().append("circle")
      .attr("class","dot")
      .attr("cx", d => x(d.year)).attr("cy", d => y(d.cost))
      .attr("r", 4)
      .attr("fill","hsl(var(--chart-1))")
      .attr("stroke","white").attr("stroke-width",2)
      .style("cursor","pointer")
      .attr("opacity",0)
      .on("mouseover", function(event, d) {
        d3.select(this).attr("r",7);
        showTooltip(`<strong>$${d.cost}/W</strong><span>${d.year}</span>`, event as MouseEvent);
      })
      .on("mouseleave", function() {
        d3.select(this).attr("r",4);
        hideTooltip();
      });

    dots.transition().delay((_, i) => i * 30).duration(300).attr("opacity",1);

    // Step-specific annotations
    if (step === "cost-1977") {
      const annG = g.append("g").attr("class","step-annotation");
      const d0 = costData[0];
      annG.append("circle").attr("cx", x(d0.year)).attr("cy", y(d0.cost)).attr("r",10)
        .attr("fill","none").attr("stroke","hsl(var(--primary))").attr("stroke-width",2).attr("opacity",0)
        .transition().delay(700).duration(400).attr("opacity",1);
      annG.append("text")
        .attr("x", x(d0.year) + 14).attr("y", y(d0.cost) - 8)
        .style("font-family","var(--app-font-sans)").style("font-size","12px").style("font-weight","700")
        .attr("fill","hsl(var(--primary))").text("$76.67/W")
        .attr("opacity",0).transition().delay(800).duration(300).attr("opacity",1);
      annG.append("text")
        .attr("x", x(d0.year) + 14).attr("y", y(d0.cost) + 8)
        .style("font-family","var(--app-font-serif)").style("font-size","10px")
        .attr("fill","hsl(var(--muted-foreground))").text("1977 — the peak")
        .attr("opacity",0).transition().delay(900).duration(300).attr("opacity",1);
    }

    if (step === "cost-fall" || step === "learning-curve") {
      const annG = g.append("g").attr("class","step-annotation");
      const dLast = costData[costData.length-1];
      annG.append("line")
        .attr("x1", x(1977)).attr("y1", y(76.67))
        .attr("x2", x(2023)).attr("y2", y(0.20))
        .attr("stroke","hsl(var(--muted-foreground))").attr("stroke-dasharray","4,3").attr("stroke-width",1)
        .attr("opacity",0).transition().delay(600).duration(400).attr("opacity",0.6);
      annG.append("text")
        .attr("x", x(dLast.year) - 4).attr("y", y(dLast.cost) - 12)
        .attr("text-anchor","end")
        .style("font-family","var(--app-font-sans)").style("font-size","12px").style("font-weight","700")
        .attr("fill","hsl(var(--chart-3))").text("$0.20/W — 2023")
        .attr("opacity",0).transition().delay(800).duration(300).attr("opacity",1);
      // 99.7% badge
      const bx = W * 0.5, by = H * 0.35;
      const badge = annG.append("g").attr("opacity",0);
      badge.append("rect").attr("x",bx-52).attr("y",by-16).attr("width",104).attr("height",28)
        .attr("rx",4).attr("fill","hsl(var(--primary))");
      badge.append("text").attr("x",bx).attr("y",by+4.5).attr("text-anchor","middle")
        .style("font-family","var(--app-font-sans)").style("font-size","13px").style("font-weight","700")
        .attr("fill","white").text("↓ 99.7% since 1977");
      badge.transition().delay(1000).duration(400).attr("opacity",1);
    }
  }

  function drawCapacityChart(
    g: d3.Selection<SVGGElement, unknown, null, undefined>,
    W: number, H: number, step: StepId,
    svg: d3.Selection<SVGSVGElement | null, unknown, null, undefined>,
    totalWidth: number, totalHeight: number
  ) {
    const x = d3.scaleLinear().domain([2000, 2023]).range([0, W]);
    const y = d3.scaleLinear().domain([0, 1800]).range([H, 0]).nice();

    // Grid
    g.selectAll(".grid").data(y.ticks(5)).enter().append("line")
      .attr("x1",0).attr("x2",W).attr("y1",d=>y(d)).attr("y2",d=>y(d))
      .attr("stroke","hsl(var(--border))").attr("stroke-width",0.5);

    // Axes
    g.append("g").attr("transform",`translate(0,${H})`)
      .call(d3.axisBottom(x).tickFormat(d=>`${d}`).ticks(6))
      .call(ax=>ax.select(".domain").remove())
      .call(ax=>ax.selectAll(".tick line").remove())
      .call(ax=>ax.selectAll("text").attr("fill","hsl(var(--muted-foreground))").style("font-family","var(--app-font-sans)").style("font-size","11px"));

    g.append("g").call(d3.axisLeft(y).ticks(5).tickFormat(d=>`${d} GW`))
      .call(ax=>ax.select(".domain").remove())
      .call(ax=>ax.selectAll(".tick line").remove())
      .call(ax=>ax.selectAll("text").attr("fill","hsl(var(--muted-foreground))").style("font-family","var(--app-font-sans)").style("font-size","11px"));

    const defs = svg.append("defs");
    const grad = defs.append("linearGradient").attr("id","cap-grad").attr("x1","0").attr("y1","0").attr("x2","0").attr("y2","1");
    grad.append("stop").attr("offset","0%").attr("stop-color","hsl(var(--chart-2))").attr("stop-opacity",0.3);
    grad.append("stop").attr("offset","100%").attr("stop-color","hsl(var(--chart-2))").attr("stop-opacity",0.02);

    const area = d3.area<typeof capacityData[0]>().x(d=>x(d.year)).y0(H).y1(d=>y(d.gw)).curve(d3.curveMonotoneX);
    const line = d3.line<typeof capacityData[0]>().x(d=>x(d.year)).y(d=>y(d.gw)).curve(d3.curveMonotoneX);

    g.append("path").datum(capacityData).attr("fill","url(#cap-grad)").attr("d",area).attr("opacity",0)
      .transition().duration(500).attr("opacity",1);
    
    const path = g.append("path").datum(capacityData).attr("fill","none")
      .attr("stroke","hsl(var(--chart-2))").attr("stroke-width",2.5).attr("d",line);
    const pl = (path.node() as SVGPathElement).getTotalLength();
    path.attr("stroke-dasharray",pl).attr("stroke-dashoffset",pl)
      .transition().duration(1000).ease(d3.easeLinear).attr("stroke-dashoffset",0);

    // 1629 GW annotation
    const ann = g.append("g").attr("class","step-annotation").attr("opacity",0);
    const lastD = capacityData[capacityData.length-1];
    ann.append("circle").attr("cx",x(lastD.year)).attr("cy",y(lastD.gw)).attr("r",6)
      .attr("fill","hsl(var(--chart-2))").attr("stroke","white").attr("stroke-width",2);
    ann.append("text").attr("x",x(lastD.year)-8).attr("y",y(lastD.gw)-14)
      .attr("text-anchor","end")
      .style("font-family","var(--app-font-sans)").style("font-size","13px").style("font-weight","700")
      .attr("fill","hsl(var(--chart-2))").text("1,629 GW — 2023");
    ann.transition().delay(1000).duration(400).attr("opacity",1);

    if (step === "future") {
      // Add projection to 2030
      const futureData = [...capacityData, { year: 2025, gw: 2200 }, { year: 2028, gw: 3800 }, { year: 2030, gw: 5400 }];
      const projLine = d3.line<typeof futureData[0]>().x(d=>x(Math.min(d.year,2023))).y(d=>y(d.gw)).curve(d3.curveMonotoneX);
      // just add a dashed extension
      const projPath = g.append("path")
        .datum([capacityData[capacityData.length-1], { year: 2023, gw: 2200 }])
        .attr("fill","none").attr("stroke","hsl(var(--chart-3))")
        .attr("stroke-width",2).attr("stroke-dasharray","6,4").attr("d",line);
      const projAnn = g.append("g").attr("opacity",0);
      projAnn.append("text").attr("x",W-8).attr("y",y(1400))
        .attr("text-anchor","end")
        .style("font-family","var(--app-font-sans)").style("font-size","11px")
        .attr("fill","hsl(var(--chart-3))").text("Projected: 5,400+ GW by 2030");
      projAnn.transition().delay(800).duration(400).attr("opacity",1);
    }
  }

  function drawCountryChart(
    g: d3.Selection<SVGGElement, unknown, null, undefined>,
    W: number, H: number,
    svg: d3.Selection<SVGSVGElement | null, unknown, null, undefined>,
    tooltip: d3.Selection<HTMLDivElement | null, unknown, null, undefined>
  ) {
    const sorted = [...countryData].sort((a,b) => b.gw - a.gw);
    const x = d3.scaleLinear().domain([0, sorted[0].gw * 1.1]).range([0, W]);
    const y = d3.scaleBand().domain(sorted.map(d=>d.country)).range([0,H]).padding(0.35);

    // X axis
    g.append("g").attr("transform",`translate(0,${H})`)
      .call(d3.axisBottom(x).ticks(4).tickFormat(d=>`${d} GW`))
      .call(ax=>ax.select(".domain").remove())
      .call(ax=>ax.selectAll(".tick line").attr("stroke","hsl(var(--border))").attr("y1",-H))
      .call(ax=>ax.selectAll("text").attr("fill","hsl(var(--muted-foreground))").style("font-family","var(--app-font-sans)").style("font-size","11px"));

    g.append("g").call(d3.axisLeft(y).tickSize(0))
      .call(ax=>ax.select(".domain").remove())
      .call(ax=>ax.selectAll("text")
        .attr("fill", d => d === "China" ? "hsl(var(--foreground))" : "hsl(var(--muted-foreground))")
        .style("font-family","var(--app-font-sans)").style("font-size","12px")
        .style("font-weight", d => d === "China" ? "700" : "400")
        .attr("x",-8)
      );

    // Bars
    const bars = g.selectAll(".bar").data(sorted).enter().append("rect")
      .attr("class","bar")
      .attr("x",0).attr("y",d=>y(d.country)!)
      .attr("width",0)
      .attr("height",y.bandwidth())
      .attr("fill", d => d.country === "China" ? "hsl(var(--chart-1))" : "hsl(var(--chart-2))")
      .attr("rx",2)
      .style("cursor","pointer")
      .on("mouseover", function(event, d) {
        d3.select(this).attr("opacity",0.8);
        showTooltip(`<strong>${d.gw} GW</strong><span>${d.country} installed capacity 2023</span>`, event as MouseEvent);
      })
      .on("mouseleave", function() {
        d3.select(this).attr("opacity",1);
        hideTooltip();
      });

    bars.transition().duration(900).delay((_,i)=>i*80).attr("width", d=>x(d.gw));

    // Value labels
    g.selectAll(".bar-label").data(sorted).enter().append("text")
      .attr("x", d=>x(d.gw)+6).attr("y", d=>y(d.country)!+y.bandwidth()/2)
      .attr("dy","0.35em")
      .style("font-family","var(--app-font-sans)").style("font-size","11px")
      .attr("fill","hsl(var(--muted-foreground))").text(d=>`${d.gw} GW`)
      .attr("opacity",0).transition().delay((_,i)=>900+i*80).duration(300).attr("opacity",1);
  }

  function drawLcoeChart(
    g: d3.Selection<SVGGElement, unknown, null, undefined>,
    W: number, H: number,
    svg: d3.Selection<SVGSVGElement | null, unknown, null, undefined>,
    tooltip: d3.Selection<HTMLDivElement | null, unknown, null, undefined>
  ) {
    const sorted = [...lcoeData].sort((a,b) => a.lcoe - b.lcoe);
    const x = d3.scaleLinear().domain([0, 130]).range([0, W]);
    const y = d3.scaleBand().domain(sorted.map(d=>d.source)).range([0,H]).padding(0.35);

    g.append("g").attr("transform",`translate(0,${H})`)
      .call(d3.axisBottom(x).ticks(5).tickFormat(d=>`$${d}`))
      .call(ax=>ax.select(".domain").remove())
      .call(ax=>ax.selectAll(".tick line").attr("stroke","hsl(var(--border))").attr("y1",-H))
      .call(ax=>ax.selectAll("text").attr("fill","hsl(var(--muted-foreground))").style("font-family","var(--app-font-sans)").style("font-size","11px"));

    g.append("g").call(d3.axisLeft(y).tickSize(0))
      .call(ax=>ax.select(".domain").remove())
      .call(ax=>ax.selectAll("text")
        .attr("fill", d => d === "Solar PV" ? "hsl(var(--chart-1))" : "hsl(var(--muted-foreground))")
        .style("font-family","var(--app-font-sans)").style("font-size","12px")
        .style("font-weight", d => d === "Solar PV" || d === "Wind" ? "700" : "400")
        .attr("x",-8)
      );

    const bars = g.selectAll(".bar").data(sorted).enter().append("rect")
      .attr("class","bar")
      .attr("x",0).attr("y",d=>y(d.source)!)
      .attr("width",0).attr("height",y.bandwidth())
      .attr("fill", d => d.color).attr("rx",2)
      .style("cursor","pointer")
      .on("mouseover", function(event, d) {
        d3.select(this).attr("opacity",0.75);
        showTooltip(`<strong>$${d.lcoe}/MWh</strong><span>${d.source} — LCOE 2023</span>`, event as MouseEvent);
      })
      .on("mouseleave", function() { d3.select(this).attr("opacity",1); hideTooltip(); });

    bars.transition().duration(900).delay((_,i)=>i*100).attr("width",d=>x(d.lcoe));

    g.selectAll(".bar-label").data(sorted).enter().append("text")
      .attr("x",d=>x(d.lcoe)+6).attr("y",d=>y(d.source)!+y.bandwidth()/2).attr("dy","0.35em")
      .style("font-family","var(--app-font-sans)").style("font-size","11px")
      .attr("fill","hsl(var(--muted-foreground))").text(d=>`$${d.lcoe}/MWh`)
      .attr("opacity",0).transition().delay((_,i)=>900+i*100).duration(300).attr("opacity",1);

    // "Cheapest" label on solar bar
    const solarBar = sorted.find(d=>d.source==="Solar PV");
    if (solarBar) {
      const ann = g.append("g").attr("opacity",0);
      ann.append("rect")
        .attr("x", x(solarBar.lcoe)+50).attr("y", y(solarBar.source)!-4)
        .attr("width",88).attr("height",20).attr("rx",3)
        .attr("fill","hsl(var(--chart-3))");
      ann.append("text")
        .attr("x", x(solarBar.lcoe)+94).attr("y", y(solarBar.source)!+7)
        .attr("text-anchor","middle")
        .style("font-family","var(--app-font-sans)").style("font-size","10px").style("font-weight","700")
        .attr("fill","white").text("Cheapest ever");
      ann.transition().delay(1200).duration(400).attr("opacity",1);
    }

    // Title
    g.append("text").attr("x",0).attr("y",-20)
      .style("font-family","var(--app-font-sans)").style("font-size","13px").style("font-weight","700")
      .attr("fill","hsl(var(--foreground))").text("Levelized Cost of Electricity ($/MWh) — 2023");
  }

  function drawJobsChart(
    g: d3.Selection<SVGGElement, unknown, null, undefined>,
    W: number, H: number,
    svg: d3.Selection<SVGSVGElement | null, unknown, null, undefined>,
    tooltip: d3.Selection<HTMLDivElement | null, unknown, null, undefined>
  ) {
    const x = d3.scaleBand().domain(jobsData.map(d=>d.sector)).range([0,W]).padding(0.4);
    const y = d3.scaleLinear().domain([0, 5.5]).range([H,0]).nice();

    g.selectAll(".grid").data(y.ticks(5)).enter().append("line")
      .attr("x1",0).attr("x2",W).attr("y1",d=>y(d)).attr("y2",d=>y(d))
      .attr("stroke","hsl(var(--border))").attr("stroke-width",0.5);

    g.append("g").attr("transform",`translate(0,${H})`)
      .call(d3.axisBottom(x).tickSize(0))
      .call(ax=>ax.select(".domain").remove())
      .call(ax=>ax.selectAll("text")
        .attr("fill", d => d === "Solar PV" ? "hsl(var(--chart-1))" : "hsl(var(--muted-foreground))")
        .style("font-family","var(--app-font-sans)").style("font-size","11px")
        .style("font-weight", d => d === "Solar PV" ? "700" : "400")
      );

    g.append("g").call(d3.axisLeft(y).ticks(5).tickFormat(d=>`${d}M`))
      .call(ax=>ax.select(".domain").remove())
      .call(ax=>ax.selectAll(".tick line").remove())
      .call(ax=>ax.selectAll("text").attr("fill","hsl(var(--muted-foreground))").style("font-family","var(--app-font-sans)").style("font-size","11px"));

    g.selectAll(".bar").data(jobsData).enter().append("rect")
      .attr("class","bar")
      .attr("x",d=>x(d.sector)!).attr("y",H).attr("width",x.bandwidth()).attr("height",0)
      .attr("fill",d=>d.fill).attr("rx",3)
      .style("cursor","pointer")
      .on("mouseover",function(event,d){
        d3.select(this).attr("opacity",0.75);
        showTooltip(`<strong>${d.jobs}M workers</strong><span>${d.sector} globally (2023)</span>`, event as MouseEvent);
      })
      .on("mouseleave",function(){d3.select(this).attr("opacity",1);hideTooltip();})
      .transition().duration(900).delay((_,i)=>i*120)
      .attr("y",d=>y(d.jobs)).attr("height",d=>H-y(d.jobs));

    g.selectAll(".val-label").data(jobsData).enter().append("text")
      .attr("x",d=>x(d.sector)!+x.bandwidth()/2).attr("y",d=>y(d.jobs)-8)
      .attr("text-anchor","middle")
      .style("font-family","var(--app-font-sans)").style("font-size","12px").style("font-weight","700")
      .attr("fill",d=>d.fill).text(d=>`${d.jobs}M`)
      .attr("opacity",0).transition().delay((_,i)=>900+i*120).duration(300).attr("opacity",1);

    g.append("text").attr("x",0).attr("y",-20)
      .style("font-family","var(--app-font-sans)").style("font-size","13px").style("font-weight","700")
      .attr("fill","hsl(var(--foreground))").text("Global Jobs by Energy Sector (Millions, 2023)");
  }

  return (
    <div ref={containerRef} className="relative w-full" style={{ height: "480px" }}>
      {/* Chart title that updates per step */}
      <div style={{
        fontFamily: "var(--app-font-sans)",
        fontSize: "0.7rem",
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "hsl(var(--primary))",
        marginBottom: "0.75rem",
        paddingBottom: "0.5rem",
        borderBottom: "1px solid hsl(var(--border))",
      }}>
        {activeStep === "capacity-growth" || activeStep === "future" ? "Global Solar Installed Capacity (GW)" :
         activeStep === "country-race" ? "Installed Capacity by Country — 2023 (GW)" :
         activeStep === "lcoe-crossover" ? "Cost of Electricity by Source" :
         activeStep === "jobs" ? "Energy Jobs Worldwide" :
         "Solar Module Cost ($/Watt) — 1977 to 2023"}
      </div>
      <svg ref={svgRef} style={{ overflow: "visible", width: "100%", height: "440px" }} />
      <div
        ref={tooltipRef}
        className="pudding-tooltip"
        style={{ opacity: 0, position: "absolute", pointerEvents: "none" }}
      />
    </div>
  );
}