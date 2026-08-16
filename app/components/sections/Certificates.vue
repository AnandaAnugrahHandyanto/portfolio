<template>
  <section
    id="certificates"
    class="py-20 lg:py-32 border-t border-border"
    aria-labelledby="certificates-title"
  >
    <div class="container-custom">
      <header class="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
        <h2
          id="certificates-title"
          class="font-sans font-light text-3xl lg:text-4xl xl:text-5xl leading-tight tracking-tight text-text animate-slide-up"
        >
          Certificates
        </h2>
        <p class="mt-4 text-lg lg:text-xl text-text-muted animate-slide-up animate-delay-100">
          Courses, certifications, and technical credentials
        </p>
      </header>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        <CertificateCard
          v-for="cert in certificates"
          :key="cert.id"
          :cert="cert"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Award } from 'lucide-vue-next'
import CertificateCard from '~/components/CertificateCard.vue'

const certificates = [
  {
    id: '1',
    name: 'Introduction to ACK',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2782409001383384',
    verifyUrl: '',
    image: '/images/certificates/certification-ack.png',
  },
  {
    id: '2',
    name: 'Introduction to Ansible',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2742409001392027',
    verifyUrl: '',
    image: '/images/certificates/certification-ansible.png',
  },
  {
    id: '3',
    name: 'Introduction to ARMS',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2762409001392022',
    verifyUrl: '',
    image: '/images/certificates/certification-arms.png',
  },
  {
    id: '4',
    name: 'Belajar Bootstrap CSS Framework',
    issuer: 'CODEPOLITAN',
    year: '2024',
    credentialId: 'XZV9AQE',
    verifyUrl: 'https://codepolitan.com/c/XZV9AQE',
    image: '/images/certificates/certification-bootstrapcss.png',
  },
  {
    id: '5',
    name: 'Introduction to Alibaba Cloud CLI',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW279240900138325',
    verifyUrl: '',
    image: '/images/certificates/certification-cloudcli.png',
  },
  {
    id: '6',
    name: 'Introduction to Function Compute',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW277240900139016',
    verifyUrl: '',
    image: '/images/certificates/certification-compute.png',
  },
  {
    id: '7',
    name: 'Belajar Dasar CSS',
    issuer: 'CODEPOLITAN',
    year: '2024',
    credentialId: '6ZPXU9T',
    verifyUrl: 'https://codepolitan.com/c/6ZPXU9T',
    image: '/images/certificates/certification-css.png',
  },
  {
    id: '8',
    name: 'Certified Developer',
    issuer: 'Alibaba Cloud',
    year: '2024',
    credentialId: 'ACCD0129580700011822',
    verifyUrl: '',
    image: '/images/certificates/certification-developaplication.png',
  },
  {
    id: '9',
    name: 'Introduction to DevOps',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW269240900138317',
    verifyUrl: '',
    image: '/images/certificates/certification-devops.png',
  },
  {
    id: '10',
    name: 'Introduction to Git',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2732409001139035',
    verifyUrl: '',
    image: '/images/certificates/certification-git.png',
  },
  {
    id: '11',
    name: 'Belajar Dasar HTML',
    issuer: 'CODEPOLITAN',
    year: '2024',
    credentialId: '9PKVU2O',
    verifyUrl: 'https://codepolitan.com/c/9PKVU2O',
    image: '/images/certificates/certification-html.png',
  },
  {
    id: '12',
    name: 'Introduction to IaC',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW271240900140666',
    verifyUrl: '',
    image: '/images/certificates/certification-iac.png',
  },
  {
    id: '13',
    name: 'Belajar JavaScript',
    issuer: 'CODEPOLITAN',
    year: '2024',
    credentialId: 'JIQCZ5U',
    verifyUrl: 'https://codepolitan.com/c/JIQCZ5U',
    image: '/images/certificates/certification-javascript.png',
  },
  {
    id: '14',
    name: 'Introduction to Jenkins',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2722409001406663',
    verifyUrl: '',
    image: '/images/certificates/certification-jenkins.png',
  },
  {
    id: '15',
    name: 'Introduction to Alibaba Cloud ROS',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW2752409001390025',
    verifyUrl: '',
    image: '/images/certificates/certification-ros.png',
  },
  {
    id: '16',
    name: 'Introduction to Serverless Computing',
    issuer: 'Alibaba Cloud Academy',
    year: '2024',
    credentialId: 'ACFW285240900138336',
    verifyUrl: '',
    image: '/images/certificates/certification-serverlesscomputing.png',
  },
] as const
</script>