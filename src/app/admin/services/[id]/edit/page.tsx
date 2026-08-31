'use client';

import React, { useEffect, useState } from 'react';
import { ServiceForm } from '@/components/admin/ServiceForm';
import { getServiceById } from '@/lib/firebase/firestore';
import { Service } from '@/lib/types/service';

interface EditServicePageProps {
  params: {
    id: string;
  };
}

export default function EditServicePage({ params }: EditServicePageProps) {
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const srv = await getServiceById(params.id);
      setService(srv);
      setLoading(false);
    }
    load();
  }, [params.id]);

  if (loading) {
    return (
      <div className="py-20 text-center font-mono text-xs text-gold uppercase">
        LOADING SERVICE DATA...
      </div>
    );
  }

  if (!service) {
    return (
      <div className="py-20 text-center text-concrete font-mono text-xs">
        SERVICE RECORD NOT FOUND
      </div>
    );
  }

  return <ServiceForm initialService={service} isEdit={true} />;
}
