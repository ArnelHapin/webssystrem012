import React, { useState, useEffect, useCallback } from 'react';
import { supabase } from './services/supabaseClient';
import { getFunFacts } from './services/geminiService';
import type { Order, PieChartData } from './types';
import OrderPieChart from './components/OrderPieChart';
import InsightsPanel from './components/InsightsPanel';
import ChartContainer from './components/ChartContainer';
import Spinner from './components/Spinner';
import ConnectionStatus from './components/ConnectionStatus';
import { CHART_COLORS } from './constants';

type ConnectionStatusType = 'connecting' | 'live' | 'offline' | 'error';

const App: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [statusData, setStatusData] = useState<PieChartData[]>([]);
  const [paymentMethodData, setPaymentMethodData] = useState<PieChartData[]>([]);
  const [statusFacts, setStatusFacts] = useState<string[]>([]);
  const [paymentFacts, setPaymentFacts] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isGeneratingFacts, setIsGeneratingFacts] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatusType>('connecting');
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  const processData = useCallback((data: Order[]) => {
    const statusCounts = data.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const paymentMethodCounts = data.reduce((acc, order) => {
      acc[order.payment_method] = (acc[order.payment_method] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    setStatusData(Object.entries(statusCounts).map(([name, value]) => ({ name, value })));
    setPaymentMethodData(Object.entries(paymentMethodCounts).map(([name, value]) => ({ name, value })));
  }, []);

  const fetchOrders = useCallback(async () => {
    const { data, error } = await supabase.from('orders').select('*');
    if (error) {
      console.error('Error fetching orders:', error);
      setError('Failed to fetch order data. Please check your network connection and Supabase table configuration.');
    } else if (data) {
      setOrders(data);
      processData(data);
    }
    setIsLoading(false);
  }, [processData]);

  useEffect(() => {
    fetchOrders();

    const channel = supabase
      .channel('orders_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        (payload) => {
          console.log('Change received!', payload);
          fetchOrders(); // Refetch all data on any change
          setIsUpdating(true);
          setTimeout(() => setIsUpdating(false), 1000); // Glow for 1 second
        }
      )
      .subscribe((status, err) => {
        if (status === 'SUBSCRIBED') {
          setConnectionStatus('live');
        } else if (status === 'CHANNEL_ERROR' || err) {
          console.error('Supabase channel error:', err);
          setConnectionStatus('error');
          setError((prev) => prev || 'Real-time connection failed. Please refresh the page.');
        } else if (status === 'TIMED_OUT') {
          setConnectionStatus('offline');
          setError((prev) => prev || 'Real-time connection timed out. Check your network.');
        } else if (status === 'CLOSED') {
          setConnectionStatus('offline');
        }
      });

    return () => {
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGenerateFacts = useCallback(async () => {
    setIsGeneratingFacts(true);
    setError(null);
    setStatusFacts([]);
    setPaymentFacts([]);

    try {
      const [statusResult, paymentResult] = await Promise.all([
        getFunFacts('Order Status Distribution', statusData),
        getFunFacts('Payment Method Usage', paymentMethodData)
      ]);
      setStatusFacts(statusResult);
      setPaymentFacts(paymentResult);
    } catch (e) {
      console.error('Error generating facts:', e);
      setError('Failed to generate insights from Gemini AI. Please check your API key and network connection.');
    } finally {
      setIsGeneratingFacts(false);
    }
  }, [statusData, paymentMethodData]);
  
  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-400">
            Real-time Order Dashboard
          </h1>
          <p className="mt-2 text-lg text-gray-400">
            Visualizing Supabase data with real-time updates and AI insights.
          </p>
          <ConnectionStatus status={connectionStatus} />
        </header>

        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <Spinner />
          </div>
        ) : error && !orders.length ? (
          <div className="text-center bg-red-900/50 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-red-400">An Error Occurred</h2>
            <p className="text-red-300 mt-2">{error}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <ChartContainer title="Order Status Distribution" isUpdating={isUpdating}>
                <OrderPieChart data={statusData} colors={CHART_COLORS} />
              </ChartContainer>
              <ChartContainer title="Payment Method Usage" isUpdating={isUpdating}>
                <OrderPieChart data={paymentMethodData} colors={CHART_COLORS.slice().reverse()} />
              </ChartContainer>
            </div>
            <div className="lg:col-span-1">
              <InsightsPanel
                statusFacts={statusFacts}
                paymentFacts={paymentFacts}
                isLoading={isGeneratingFacts}
                onGenerate={handleGenerateFacts}
                error={error}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
