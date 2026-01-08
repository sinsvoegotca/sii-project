import React, { useState } from 'react';
import { getDecision } from './api';
import { DecisionResult } from './types';

function App() {
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [minInternet, setMinInternet] = useState<string>('');
  const [minMinutes, setMinMinutes] = useState<string>('');
  const [results, setResults] = useState<DecisionResult[] | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleClick = async () => {
    if (!maxPrice || !minInternet || !minMinutes) {
      alert('Пожалуйста, заполните все поля!');
      return;
    }

    if (Number(maxPrice) <= 0 || Number(minInternet) < 0 || Number(minMinutes) < 0) {
      alert('Пожалуйста, введите корректные значения!');
      return;
    }

    setLoading(true);
    try {
      const data = {
        max_price: Number(maxPrice),
        min_internet: Number(minInternet),
        min_minutes: Number(minMinutes),
      };

      const res = await getDecision(data);
      setResults(res);
    } catch (error) {
      alert('Произошла ошибка при подборе тарифа');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: '40px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: 15 }}> Подбор тарифа</h1>

      <div
        style={{
          textAlign: 'center',
          marginBottom: 30,
          color: '#666',
          lineHeight: 1.5,
        }}>
        <p>
          <strong>Добро пожаловать в сервис подбора мобильного тарифа!</strong>
        </p>
        <p style={{ fontSize: '14px' }}>
          Укажите ваши требования к тарифу, и наш алгоритм подберёт для вас
          <strong> 3 наиболее подходящих варианта</strong> из 15 доступных тарифов. Оценка каждого тарифа показывается в процентах от 0 до
          100%.
        </p>
      </div>

      <div
        style={{
          backgroundColor: '#f8f9fa',
          padding: '20px',
          borderRadius: '10px',
          marginBottom: '20px',
          border: '1px solid #e9ecef',
        }}>
        <h3 style={{ marginTop: 0, marginBottom: 20, color: '#495057' }}> Введите ваши требования</h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
          <div>
            <label style={{ display: 'block', marginBottom: 5, fontWeight: '500' }}>Максимальная цена (₽): *</label>
            <input
              type="number"
              placeholder="Например: 500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              min="0"
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: 5,
                border: '1px solid #ced4da',
                fontSize: '16px',
              }}
            />
            <small style={{ color: '#6c757d', fontSize: '12px' }}>Какую максимальную сумму вы готовы платить ежемесячно</small>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 5, fontWeight: '500' }}>Минимум интернет (ГБ): *</label>
            <input
              type="number"
              placeholder="Например: 5"
              value={minInternet}
              onChange={(e) => setMinInternet(e.target.value)}
              min="0"
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: 5,
                border: '1px solid #ced4da',
                fontSize: '16px',
              }}
            />
            <small style={{ color: '#6c757d', fontSize: '12px' }}>Сколько гигабайт интернета вам нужно в месяц</small>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: 5, fontWeight: '500' }}>Минимум минут: *</label>
            <input
              type="number"
              placeholder="Например: 100"
              value={minMinutes}
              onChange={(e) => setMinMinutes(e.target.value)}
              min="0"
              style={{
                width: '100%',
                padding: '10px',
                borderRadius: 5,
                border: '1px solid #ced4da',
                fontSize: '16px',
              }}
            />
            <small style={{ color: '#6c757d', fontSize: '12px' }}>Сколько минут для звонков вам нужно в месяц</small>
          </div>

          <button
            onClick={handleClick}
            disabled={loading}
            style={{
              padding: '12px',
              backgroundColor: loading ? '#6c757d' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: 5,
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: 'bold',
              fontSize: '16px',
              marginTop: '10px',
            }}
            onMouseOver={(e) => {
              if (!loading) e.currentTarget.style.backgroundColor = '#218838';
            }}
            onMouseOut={(e) => {
              if (!loading) e.currentTarget.style.backgroundColor = '#28a745';
            }}>
            {loading ? 'Подбираем...' : ' Подобрать тариф'}
          </button>
        </div>
      </div>

      {results && (
        <div style={{ marginTop: 30 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 15,
            }}>
            <h2 style={{ margin: 0 }}> Результаты подбора</h2>
            <span
              style={{
                fontSize: '14px',
                color: '#6c757d',
                backgroundColor: '#e7f5ff',
                padding: '4px 8px',
                borderRadius: '4px',
              }}>
              Показано: {results.length} из 15 тарифов
            </span>
          </div>

          {results.length === 0 ? (
            <div
              style={{
                padding: '20px',
                textAlign: 'center',
                backgroundColor: '#fff3cd',
                borderRadius: '8px',
                border: '1px solid #ffeaa7',
              }}>
              <p style={{ margin: 0, color: '#856404' }}>
                <strong> Не найдено подходящих тарифов</strong>
                <br />
                Попробуйте изменить критерии поиска
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
              {results.map((r, i) => (
                <div
                  key={i}
                  style={{
                    border: i === 0 ? '2px solid #4caf50' : '1px solid #dee2e6',
                    borderRadius: 10,
                    padding: 20,
                    backgroundColor: i === 0 ? '#f8fff9' : 'white',
                    boxShadow: i === 0 ? '0 4px 12px rgba(76, 175, 80, 0.2)' : '0 2px 8px rgba(0,0,0,0.08)',
                    position: 'relative',
                  }}>
                  {i === 0 && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '-10px',
                        left: '20px',
                        backgroundColor: '#4caf50',
                        color: 'white',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                      }}>
                      🥇 Лучший вариант
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h3 style={{ margin: '0 0 15px 0', color: '#343a40' }}>{r.name}</h3>
                    <div
                      style={{
                        padding: '6px 12px',
                        backgroundColor: r.rating >= 80 ? '#d4edda' : r.rating >= 60 ? '#d1ecf1' : r.rating >= 40 ? '#fff3cd' : '#f8d7da',
                        color: r.rating >= 80 ? '#155724' : r.rating >= 60 ? '#0c5460' : r.rating >= 40 ? '#856404' : '#721c24',
                        borderRadius: '20px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                      }}>
                      Оценка: {r.rating}%
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 15,
                      marginBottom: 15,
                    }}>
                    <div>
                      <span style={{ color: '#6c757d', fontSize: '14px' }}>Цена:</span>
                      <p style={{ margin: '5px 0', fontSize: '18px', fontWeight: 'bold' }}>{r.price} ₽</p>
                    </div>
                    <div>
                      <span style={{ color: '#6c757d', fontSize: '14px' }}>Интернет:</span>
                      <p style={{ margin: '5px 0', fontSize: '18px', fontWeight: 'bold' }}>{r.internet} ГБ</p>
                    </div>
                    <div>
                      <span style={{ color: '#6c757d', fontSize: '14px' }}>Минуты:</span>
                      <p style={{ margin: '5px 0', fontSize: '18px', fontWeight: 'bold' }}>{r.minutes}</p>
                    </div>
                    <div>
                      <span style={{ color: '#6c757d', fontSize: '14px' }}>SMS:</span>
                      <p style={{ margin: '5px 0', fontSize: '18px', fontWeight: 'bold' }}>{r.sms}</p>
                    </div>
                  </div>

                  {i === 0 && r.rating >= 80 && (
                    <div
                      style={{
                        padding: '10px',
                        backgroundColor: '#e7f5ff',
                        borderRadius: '5px',
                        marginTop: '10px',
                        fontSize: '14px',
                        color: '#0c5460',
                      }}>
                      💡 Этот тариф оптимально соответствует вашим требованиям и имеет наилучшее соотношение цены и качества
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          <div
            style={{
              marginTop: 20,
              padding: '15px',
              backgroundColor: '#f8f9fa',
              borderRadius: '8px',
              fontSize: '13px',
              color: '#6c757d',
            }}>
            <p style={{ margin: 0 }}>
              <strong> Как работает подбор:</strong> Алгоритм анализирует 15 тарифов по 3 критериям: цена, интернет и минуты. Тарифы
              оцениваются от 0 до 100%, где 100% — идеальное соответствие. Тарифы с оценкой ниже 0% не отображаются.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
