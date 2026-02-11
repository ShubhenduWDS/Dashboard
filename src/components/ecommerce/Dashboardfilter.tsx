"use client";

import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import CardSkeleton from "./Cardsloader";
type DashboardFilterContextType = {
  year: number;
  month: string;
  setYear: (y: number) => void;
  setMonth: (m: string) => void;
  overallScore: number | null;
  dimensions: any[];
  loading: boolean;
};

const DashboardFilterContext = createContext<DashboardFilterContextType | null>(null);

export function DashboardFilterProvider({ children }: { children: React.ReactNode }) {
  const [year, setYear] = useState(2025);
  const [month, setMonth] = useState("July");  
  const [overallScore, setOverallScore] = useState<number | null>(null);
  const [dimensions, setDimensions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let overallData;
    let dimensionData;
    const fetchData = async () => {
      try {
        setLoading(true);
        const overallRes = await axios.get(
          `http://localhost:8080/api/reports/overall/${month}/${year}`
        );
        const dimensionRes = await axios.get(
          `http://localhost:8080/api/reports/dimension/${month}/${year}`
        );
        try{
          overallData = overallRes.data;
          dimensionData = dimensionRes.data;
        }catch(err){
          console.error("Error parsing JSON:", err);
          setOverallScore(0);
          setDimensions([]);
          return;
        } 
        setOverallScore(overallData.score ?? 0);
        setDimensions(dimensionData);
      } catch (error) {
        console.error("Error fetching data:", error);
        setOverallScore(0);
        setDimensions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [year, month]);
  
  return (
    <DashboardFilterContext.Provider
      value={{ year, month, setYear, setMonth, overallScore, dimensions, loading }}
    >
      {children}
    </DashboardFilterContext.Provider>
  );
}

export const useDashboardFilter = () => {
  const ctx = useContext(DashboardFilterContext);
  if (!ctx) throw new Error("useDashboardFilter must be used inside provider");
  return ctx;
};

