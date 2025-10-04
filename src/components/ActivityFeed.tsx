import React from 'react';
import { SharedBackground } from './SharedBackground';
import { StatusBar } from './StatusBar';
import { StandardHeader } from './StandardHeader';

// Avatar containers
function Container() {
  return (
    <div className="bg-white relative rounded-[2.06422e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 size-[39.997px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[39.997px]">
        <p className="font-['Inter:Regular',_sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1a1a1a] text-[14px] text-nowrap tracking-[-0.1504px] whitespace-pre">👨‍💼</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="bg-white relative rounded-[2.06422e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 size-[39.997px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[39.997px]">
        <p className="font-['Inter:Regular',_sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1a1a1a] text-[14px] text-nowrap tracking-[-0.1504px] whitespace-pre">👩‍🎨</p>
      </div>
    </div>
  );
}

// First activity card content
function Paragraph() {
  return (
    <div className="basis-0 grow h-[48.004px] min-h-px min-w-px relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[48.004px] relative w-full">
        <p className="absolute font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#1a1a1a] text-[16px] top-[-0.15px] w-[160px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          You added Bella Vista Dinner
        </p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[24.002px] relative shrink-0 w-[50.042px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24.002px] relative w-[50.042px]">
        <p className="absolute font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#1a1a1a] text-[16px] top-[-0.15px] w-[51px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          $89.47
        </p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex h-[48.004px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Paragraph />
      <Paragraph1 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[15.995px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] left-0 text-[12px] text-gray-500 text-nowrap top-[0.61px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        2h
      </p>
    </div>
  );
}

function Container2() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.999px] items-start relative w-full">
        <Container1 />
        <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] relative shrink-0 text-[14px] text-gray-500 text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
          Split between 3 people in Foodie Crew
        </p>
        <Paragraph2 />
      </div>
    </div>
  );
}

function ActivityItem() {
  return (
    <div className="relative shrink-0 w-full" data-name="ActivityFeed">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[15.995px] items-start relative w-full">
        <Container />
        <Container2 />
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="bg-[rgba(88,86,214,0.1)] relative rounded-[16px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[#5856d6] border-[0.615px] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[16.615px] relative w-full">
          <ActivityItem />
        </div>
      </div>
    </div>
  );
}

// Second activity card content
function Paragraph3() {
  return (
    <div className="absolute h-[24.002px] left-0 top-0 w-[179.529px]" data-name="Paragraph">
      <p className="absolute font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#1a1a1a] text-[16px] text-nowrap top-[-0.15px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Sarah paid you $25.00
      </p>
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="absolute h-[24.002px] right-[0.11px] top-0 w-[61px]" data-name="Paragraph">
      <p className="absolute font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#1a1a1a] text-[16px] top-[-0.15px] w-[61px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        +$25.00
      </p>
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[24.002px] relative shrink-0 w-full" data-name="Container">
      <Paragraph3 />
      <Paragraph4 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[19.994px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[14px] text-gray-500 text-nowrap top-[0.23px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        For Weekend Trip expenses
      </p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="h-[15.995px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] left-0 text-[12px] text-gray-500 text-nowrap top-[0.61px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        1d
      </p>
    </div>
  );
}

function Container5() {
  return (
    <div className="basis-0 grow h-[67.988px] min-h-px min-w-px relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.999px] h-[67.988px] items-start relative w-full">
        <Container4 />
        <Paragraph5 />
        <Paragraph6 />
      </div>
    </div>
  );
}

function ActivityItem1() {
  return (
    <div className="h-[67.988px] relative shrink-0 w-full" data-name="ActivityFeed">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[15.995px] h-[67.988px] items-start relative w-full">
        <Container3 />
        <Container5 />
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[0.615px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[16.615px] relative w-full">
          <ActivityItem1 />
        </div>
      </div>
    </div>
  );
}

// Third activity card - Group creation
function Container9() {
  return (
    <div className="bg-white relative rounded-[2.06422e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 size-[39.997px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[39.997px]">
        <p className="font-['Inter:Regular',_sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1a1a1a] text-[14px] text-nowrap tracking-[-0.1504px] whitespace-pre">👨‍🎓</p>
      </div>
    </div>
  );
}

function ActivityItem2() {
  return (
    <div className="h-[67.988px] relative shrink-0 w-full" data-name="ActivityFeed">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[15.995px] h-[67.988px] items-start relative w-full">
        <Container9 />
        <div className="basis-0 grow h-[67.988px] min-h-px min-w-px relative shrink-0" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.999px] h-[67.988px] items-start relative w-full">
            <div className="h-[24.002px] relative shrink-0 w-full" data-name="Container">
              <div className="absolute h-[24.002px] left-0 top-0 w-[179.529px]" data-name="Paragraph">
                <p className="absolute font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#1a1a1a] text-[16px] text-nowrap top-[-0.15px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Ben created Roommates
                </p>
              </div>
            </div>
            <div className="h-[19.994px] relative shrink-0 w-full" data-name="Paragraph">
              <p className="absolute font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[14px] text-gray-500 text-nowrap top-[0.23px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
                A new group for shared expenses
              </p>
            </div>
            <div className="h-[15.995px] relative shrink-0 w-full" data-name="Paragraph">
              <p className="absolute font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] left-0 text-[12px] text-gray-500 text-nowrap top-[0.61px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
                2d
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[0.615px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[16.615px] relative w-full">
          <ActivityItem2 />
        </div>
      </div>
    </div>
  );
}

// Fourth activity card - Expense split
function Container10() {
  return (
    <div className="bg-white relative rounded-[2.06422e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)] shrink-0 size-[39.997px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[39.997px]">
        <p className="font-['Inter:Regular',_sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#1a1a1a] text-[14px] text-nowrap tracking-[-0.1504px] whitespace-pre">👩‍🦰</p>
      </div>
    </div>
  );
}

function ActivityItem3() {
  return (
    <div className="h-[67.988px] relative shrink-0 w-full" data-name="ActivityFeed">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[15.995px] h-[67.988px] items-start relative w-full">
        <Container10 />
        <div className="basis-0 grow h-[67.988px] min-h-px min-w-px relative shrink-0" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.999px] h-[67.988px] items-start relative w-full">
            <div className="h-[24.002px] relative shrink-0 w-full" data-name="Container">
              <div className="absolute h-[24.002px] left-0 top-0 w-[179.529px]" data-name="Paragraph">
                <p className="absolute font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#1a1a1a] text-[16px] text-nowrap top-[-0.15px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
                  Chloe added Coffee & Pastries
                </p>
              </div>
              <div className="absolute h-[24.002px] right-[0.11px] top-0 w-[61px]" data-name="Paragraph">
                <p className="absolute font-['Instrument_Sans:Medium',_sans-serif] font-medium leading-[24px] left-0 text-[#1a1a1a] text-[16px] top-[-0.15px] w-[61px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                  $18.50
                </p>
              </div>
            </div>
            <div className="h-[19.994px] relative shrink-0 w-full" data-name="Paragraph">
              <p className="absolute font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] left-0 text-[14px] text-gray-500 text-nowrap top-[0.23px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
                Split between 2 people in Roommates
              </p>
            </div>
            <div className="h-[15.995px] relative shrink-0 w-full" data-name="Paragraph">
              <p className="absolute font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[16px] left-0 text-[12px] text-gray-500 text-nowrap top-[0.61px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
                3d
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Card">
      <div aria-hidden="true" className="absolute border-[0.615px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start p-[16.615px] relative w-full">
          <ActivityItem3 />
        </div>
      </div>
    </div>
  );
}

function Container6() {
  return (
    <div className="space-y-3" data-name="Container">
      <Card />
      <Card1 />
      <Card2 />
      <Card3 />
    </div>
  );
}

function Button() {
  return (
    <div className="text-center mt-8" data-name="Button">
      <p className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[20px] text-[#5856d6] text-[14px] text-nowrap whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
        Load more activity
      </p>
    </div>
  );
}

export function ActivityFeed() {
  return (
    <div className="relative size-full max-w-md mx-auto min-h-screen">
      <SharedBackground variant="activity" />
      <StatusBar />
      
      <div className="relative z-10 min-h-screen pb-24">
        <StandardHeader 
          title="Activity"
          rightButton={{
            onClick: () => {},
            icon: 'add'
          }}
          searchButton={{
            onClick: () => {}
          }}
        />

        <div className="px-6">
          <h2 className="font-['Instrument_Sans:Regular',_sans-serif] font-normal leading-[28px] text-[18px] text-gray-500 mb-6" style={{ fontVariationSettings: "'wdth' 100" }}>
            Your recent transactions
          </h2>
          
          <Container6 />
          <Button />
        </div>
      </div>
    </div>
  );
}