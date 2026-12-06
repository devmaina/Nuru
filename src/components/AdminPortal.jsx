import React from 'react';
import {
  LogIn,
  LogOut,
  Trash2,
  ShoppingBag,
  MessageSquare,
  ShieldAlert,
  Lock,
} from 'lucide-react';
import { ADMIN_EMAIL } from '../data/catalog';
import {
  auth,
  signInWithPopup,
  googleProvider,
  signOut,
} from '../lib/firebase';

function formatTimestamp(ts) {
  if (!ts) return 'Pending';
  const date = typeof ts.toDate === 'function' ? ts.toDate() : new Date(ts);
  if (Number.isNaN(date.getTime())) return 'Pending';
  return date.toLocaleString('en-KE', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function AdminPortal({
  user,
  orders,
  inquiries,
  onDeleteOrder,
  onDeleteInquiry,
}) {
  const isAuthorized = user?.email === ADMIN_EMAIL;

  const totalRevenue = orders.reduce(
    (sum, o) => sum + (typeof o.total === 'number' ? o.total : 0),
    0
  );

  return (
    <section className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">
            Admin Portal
          </h2>
          <p className="text-sm text-zinc-600 mt-1">
            Orders, pricing totals, and visitor enquiries ordered by date.
          </p>
        </div>

        {user && (
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-zinc-600 truncate max-w-[220px]">
              {user.email}
            </span>
            <button
              type="button"
              onClick={() => signOut(auth)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-800 bg-white border border-zinc-300 rounded-lg hover:bg-zinc-100 transition-colors whitespace-nowrap"
            >
              <LogOut size={15} />
              <span>Sign Out</span>
            </button>
          </div>
        )}
      </div>

      {!user ? (
        <div className="bg-white border border-zinc-200 rounded-2xl p-10 text-center max-w-lg mx-auto space-y-5">
          <div className="w-12 h-12 rounded-xl bg-[#0b0b0c] text-[#eab308] flex items-center justify-center mx-auto">
            <Lock size={22} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-zinc-900">Administrator Sign In</h3>
            <p className="text-sm text-zinc-600">
              Sign in with the authorized administrator Google account to view orders and enquiries.
            </p>
          </div>
          <button
            type="button"
            onClick={() => signInWithPopup(auth, googleProvider)}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#eab308] text-[#0b0b0c] text-sm font-bold rounded-lg hover:bg-[#ca8a04] hover:text-white transition-colors"
          >
            <LogIn size={18} />
            <span>Sign In with Google</span>
          </button>
        </div>
      ) : !isAuthorized ? (
        <div className="bg-white border border-red-200 rounded-2xl p-10 text-center max-w-lg mx-auto space-y-4">
          <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center mx-auto">
            <ShieldAlert size={22} />
          </div>
          <h3 className="text-xl font-bold text-zinc-900">Access Restricted</h3>
          <p className="text-sm text-zinc-600">
            Signed in as <span className="font-mono font-semibold">{user.email}</span>. Only the designated administrator account can access records.
          </p>
          <button
            type="button"
            onClick={() => signOut(auth)}
            className="px-5 py-2.5 bg-[#0b0b0c] text-white text-xs font-bold rounded-lg hover:bg-zinc-800 transition-colors"
          >
            Switch Account
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {/* Summary KPI Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white border border-zinc-200 rounded-xl p-5">
              <p className="text-xs font-medium text-zinc-500">Total Orders</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-zinc-900 mt-1">
                {orders.length}
              </p>
            </div>
            <div className="bg-[#0b0b0c] border border-zinc-800 rounded-xl p-5 text-white">
              <p className="text-xs font-medium text-zinc-400">Total Order Value</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-[#eab308] mt-1">
                KES {totalRevenue.toLocaleString()}
              </p>
            </div>
            <div className="bg-white border border-zinc-200 rounded-xl p-5">
              <p className="text-xs font-medium text-zinc-500">Total Enquiries</p>
              <p className="text-2xl font-bold font-mono tabular-nums text-zinc-900 mt-1">
                {inquiries.length}
              </p>
            </div>
          </div>

          {/* Orders Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag size={18} className="text-[#ca8a04]" />
                <h3 className="text-lg font-bold text-zinc-900">Orders</h3>
                <span className="text-xs font-mono text-zinc-500">({orders.length})</span>
              </div>
              <span className="text-xs text-zinc-500">Sorted newest first</span>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-zinc-50 border-b border-zinc-200">
                  <tr>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600 whitespace-nowrap">
                      Date
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600">
                      Customer & Contact
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600">
                      School & Location
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600">
                      Items Ordered
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600 text-right whitespace-nowrap">
                      Price (KES)
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600 text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-sm">
                  {orders.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-zinc-500">
                        No orders recorded yet.
                      </td>
                    </tr>
                  ) : (
                    orders.map((order) => (
                      <tr key={order.id} className="hover:bg-zinc-50/70 transition-colors">
                        <td className="px-4 py-3.5 text-xs font-mono tabular-nums text-zinc-500 whitespace-nowrap align-top">
                          {formatTimestamp(order.createdAt)}
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <p className="font-semibold text-zinc-900">{order.customerName}</p>
                          <p className="text-xs font-mono text-zinc-600 mt-0.5">{order.contact}</p>
                          {order.email && (
                            <p className="text-xs text-zinc-500 mt-0.5">{order.email}</p>
                          )}
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <p className="font-medium text-zinc-900">{order.school}</p>
                          <p className="text-xs text-zinc-500 mt-0.5">
                            {order.location} {order.role ? `· ${order.role}` : ''}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <ul className="space-y-1 text-xs text-zinc-700">
                            {Array.isArray(order.items) &&
                              order.items.map((item, idx) => (
                                <li key={idx}>{item}</li>
                              ))}
                          </ul>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono tabular-nums font-bold text-zinc-900 whitespace-nowrap align-top">
                          {typeof order.total === 'number'
                            ? `KES ${order.total.toLocaleString()}`
                            : 'Quote'}
                        </td>
                        <td className="px-4 py-3.5 text-right align-top">
                          <button
                            type="button"
                            onClick={() => onDeleteOrder(order.id)}
                            aria-label="Delete order"
                            className="p-1.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Enquiries Table */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare size={18} className="text-[#ca8a04]" />
                <h3 className="text-lg font-bold text-zinc-900">Enquiries</h3>
                <span className="text-xs font-mono text-zinc-500">({inquiries.length})</span>
              </div>
              <span className="text-xs text-zinc-500">Sorted newest first</span>
            </div>

            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-zinc-50 border-b border-zinc-200">
                  <tr>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600 whitespace-nowrap">
                      Date
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600">
                      Name
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600">
                      Email & Phone
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600">
                      Subject
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600">
                      Message
                    </th>
                    <th className="px-4 py-3 text-xs font-semibold text-zinc-600 text-right">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 text-sm">
                  {inquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-12 text-center text-zinc-500">
                        No enquiries recorded yet.
                      </td>
                    </tr>
                  ) : (
                    inquiries.map((inq) => (
                      <tr key={inq.id} className="hover:bg-zinc-50/70 transition-colors">
                        <td className="px-4 py-3.5 text-xs font-mono tabular-nums text-zinc-500 whitespace-nowrap align-top">
                          {formatTimestamp(inq.createdAt)}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-zinc-900 align-top">
                          {inq.name}
                        </td>
                        <td className="px-4 py-3.5 align-top">
                          <p className="text-xs text-zinc-700">{inq.email || '—'}</p>
                          <p className="text-xs font-mono text-zinc-600 mt-0.5">
                            {inq.whatsapp || '—'}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium text-zinc-800 align-top whitespace-nowrap">
                          {inq.subject || 'General Inquiry'}
                        </td>
                        <td className="px-4 py-3.5 text-xs text-zinc-600 max-w-sm leading-relaxed align-top">
                          {inq.message}
                        </td>
                        <td className="px-4 py-3.5 text-right align-top">
                          <button
                            type="button"
                            onClick={() => onDeleteInquiry(inq.id)}
                            aria-label="Delete enquiry"
                            className="p-1.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
