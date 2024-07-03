"use client";
/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import Image from "next/image";
import "./_terms-and-conditions.scss";
import vacabeeLogo from "../../public/images/vacabe-logo-white.png";
import { useRouter } from "next/navigation";

export default function TermsAndConditions() {
  const router = useRouter();
  return (
    <div className="container w-full bg-cover ">
      <div className="termAndCond--header flex justify-between pt-6 px-8  ">
        <div className="termAndCond--headerLogo">
          <div>
            <Image
              src={vacabeeLogo}
              width={180}
              height={70}
              alt="Logo Vacabee"
            />
          </div>
        </div>
        <div className="termAndCond--headerAction">
          <p
            className="hover:text-amber-300 hover:cursor-pointer pt-2"
            onClick={() => router.back()}
          >
            Back
          </p>
        </div>
      </div>
      <div className="termAndCond--title mb-4">
        <h1>VACABEE</h1>
        <h2 className="font-bold">MEMBERSHIP TERMS AND CONDITIONS</h2>
      </div>
      <div className="termAndCond--content w-auto mx-10">
        <p className="text-white">
          These Vacabee Membership Terms and Conditions (these{" "}
          <b>"Terms and Conditions"</b>) set forth a legally binding agreement
          between MSG Solutions USA, LLC and its affiliates (collectively,
          <b>"MSG"</b>, <b>"us"</b>, or <b>"our"</b>) and each person or entity
          (<b>"Member"</b>, <b>"you"</b>, or
          <b> "your"</b>) who joins a membership program (a "Program") offered
          by MSG which provides the Member with access to exclusive and/or
          discounted products and services through Vacabee.com (“Vacabee”). The
          Program and Member Benefits (as defined below) are offered at our sole
          discretion. MSG will provide you with the Member Benefits as described
          in these Terms and Conditions.
        </p>
        <br />
        <p className="text-white">
          You are advised to carefully review these Terms and Conditions,
          together with all terms, conditions, policies, rules, and regulations
          (collectively, <b>"Supplier Terms"</b>) of any third-party supplier
          with respect to any product or service offered through the Program
          (each, a<b>"Supplier"</b>). By joining as a Member of the Program,
          purchasing products and services through the Program, or redeeming
          offers for or otherwise purchasing products or services available from
          Suppliers, Member acknowledges and agrees to be bound by these Terms
          and Conditions and all Supplier
        </p>
        <h3 className="text-white font-bold py-4">Membership Eligibility </h3>
        <p className="text-white  py-4">
          Your membership in the Program (<b>"Membership"</b>) includes access
          to certain benefits available exclusively to Members (collectively,
          <b>"Member Benefits"</b>). Member Benefits consist of Education
          Benefits, Travel Benefits, and a Travel Coach, as more particularly
          described in these Terms and Conditions. Membership in the Program is
          available to individuals who have reached the age of majority in their
          state or country of residence, provided that, Membership in the
          Program and certain Member Benefits are void where prohibited by law.
          Without limiting the generality of the foregoing, residents of the
          following U.S. states are ineligible for Membership in the Program,
          and any enrollment or attempted enrollment for Membership in the
          Program by such persons shall be null and void: California, Hawaii,
          Kentucky, Minnesota, Missouri, Nevada, New Hampshire, Virginia, and
          Washington. The same rules apply with the countries from the OFAC
          list. Any use of a virtual private network (<b>“VPN”</b>) for purposes
          of circumventing the eligibility restrictions set forth herein is
          strictly prohibited. By enrolling in the Program, you certify that you
          meet the eligibility requirements set forth in these Terms and
          Conditions.
        </p>
        <br />
        <p className="text-white ">
          MSG reserves the right to suspend, discontinue, or terminate your
          Membership if MSG reasonably suspects that you do not or no longer
          satisfy the eligibility requirements, or of using your Membership
          and/or Member Benefits in a manner inconsistent with these Terms and
          Conditions.
        </p>
        <br />
        <p className="text-white pb-4">
          The Program is intended for personal use and may not be used for
          commercial purposes.
        </p>

        <h3 className="text-white font-bold py-4">
          Member Benefits, Availability, and Marketing
        </h3>
        <p className="text-white py-2">
          Member Benefits may be added, removed, or substituted by MSG without
          notice. MSG will use commercially reasonable efforts to update
          pricing, availability, terms and conditions of use, cancellation and
          refund policies, and other material terms for Member Benefits offered
          on Vacabee. Membership in the Program is intended for personal use and
          may not be used for commercial purposes.
        </p>
        <p className="text-white py-4">
          We have contracted with Arrivia, Inc. (“Arrivia”) to fulfill certain
          of the Member Benefits. Members hereby consent to receive standard or
          autodialed calls and/or pre-recorded telemarketing calls and text
          messages concerning products and services offered through their
          Membership by or on behalf of MSG and/or Arrivia to the telephone
          numbers provided when enrolling in such Membership. You acknowledge
          and understand that the foregoing consent is not required to make any
          purchase of goods or services from MSG or Arrivia, and that such
          consent may be revoked at any time.
        </p>

        <h3 className="text-white  py-4 underline">Education Benefits </h3>
        <p className="text-white py-2">
          Education Benefits consist of access to Edu-Hive, our Members-only
          resource for empowering your travel and earning journey. Through
          Edu-Hive, Members can expand their knowledge through online basic
          courses ("Basic Courses") and more comprehensive advanced courses
          ("Advanced Courses") to learn how to maximize their Travel Benefits,
          establish an income stream through the Vacabee Affiliate Program,
          expand their knowledge of blockchain, artificial intelligence ("AI"),
          and cryptocurrencies, and enhance their travel influencer skills via
          social media storytelling.
        </p>
        <p className="py-2">
          Your Membership includes exclusive access to Basic Courses at no
          additional cost and offers you access to purchase Advanced Courses
          intended to provide more in-depth instruction on a particular topic.
          Subject to your payment of any applicable membership fees and your
          compliance with these Terms and Conditions and all other terms related
          to Vacabee, the Program, and the Membership Benefits, MSG grants you a
          non-exclusive, non-transferable, limited, revocable right and license,
          during your Membership, to access, view, use, and display Basic
          Courses and/or Advanced Courses for your personal, non-commercial use.
        </p>
        <p className="pb-4 pt-2">
          You may request a refund for any Advanced Course purchased through
          your Membership by completing a Refund Request Form and e-mailing it
          to support@vacabee.com within 15 days of accessing the Advanced
          Course. Refunds are usually processed within 30 days after receipt and
          approval of a Refund Request.
        </p>
        <h3 className="text-white  py-4 underline">Travel Benefits </h3>
        <p className="text-white pt-2 pb-4">
          Travel Benefits consist of access to our Members-only travel club,
          exclusive discounts for travel services and accommodations, the
          ability to earn and redeem rewards credits for qualifying travel
          purchases, a 110% Best Value Guarantee, and other related benefits as
          more particularly described and subject to the terms and conditions
          for such benefits (collectively, "Travel Benefits Terms and
          Conditions") as set forth in your Member portal at members.vacabee.com
          (the "Member Portal"), which are incorporated herein. In the event of
          any conflict between these Terms and Conditions and the Travel
          Benefits Terms and Conditions, the Travel Benefits Terms and
          Conditions shall prevail with respect to the purchase of travel or
          travel services by Members.
        </p>
        <h3 className="text-white py-4 underline">Travel Coach </h3>
        <p className="pt-2 pb-4">
          The Program integrates AI technology to provide Members with a
          personalized travel experience through Mr. Bee, your personal AI
          travel coach (the "Travel Coach"). The Travel Coach leverages AI
          technology to assist Members in planning their next travel experience
          by suggesting destinations, recommending activities, and optimizing
          itineraries based on individual Member preferences and travel goals,
          ensuring that Members make the most of their travel experience and the
          Travel Benefits.
        </p>
        <h3 className="text-white font-bold py-4 ">
          Membership Enrollment; Fees; Automatic Renewal{" "}
        </h3>
        <p className="py-2">
          The Program has three (3) Membership tiers which you may join,
          consisting of: (i) Standard Membership; (ii) Premium Membership; and
          (iii) First Membership. You may enroll in a Membership by creating an
          account on Vacabee, submitting a Membership application for the
          applicable Membership tier, and paying the Membership fee for your
          Membership tier.
        </p>
        <p className="uppercase pt-2 pb-4">
          THE TERM OF YOUR MEMBERSHIP BEGINS ON THE DATE YOU ENROLL AND
          CONTINUES FOR A ONE (1)-YEAR PERIOD. THEREAFTER, THE MEMBERSHIP TERM
          SHALL <span className="underline">AUTOMATICALLY RENEW</span> FOR
          ADDITIONAL ONE (1)-YEAR PERIODS UNTIL CANCELLED AS PROVIDED HEREIN.
        </p>
        <p className=" pt-2 pb-4">
          Current enrollment fees for each Membership tier (
          <b>"Membership Fees"</b>) shall be as set forth in the Membership Fee
          Statement provided to the Member at the time of enrollment, as the
          same may be modified or supplemented from time to time: Standard Membership: Public Retail Price: $3,290 - $9.95/monthly. Premium membership: Public Retail Price: $4,990 -
$14.95/monthly.  All Membership Fees are stated and payable in U.S. Dollars.
*Selected members can have a contract with a promotinal price and no additional monthly installments. In that case the renewal fee is lowered to a total of $99 per year and $0 monthly fees. Membership
          Fees are subject to change in our discretion. We will notify you of
          any changes to Membership Fees at least 30 days before these changes
          take effect.
        </p>
        <p className=" pt-2 pb-4">
          Membership Fees must be paid in a single annual payment in advance.
          You will not be eligible to access the Member Benefits unless your
          Membership Fees are current and paid for the applicable Membership
          term. In return for receiving the Member Benefits, you promise to pay
          MSG (in advance) according to the Membership type and associated
          Membership Fees.
        </p>
        <p className=" pt-2 pb-4">
          MSG accepts payment of Membership Fees via credit or debit card, ACH
          transfer, PayPal, or cryptocurrency. Please refer to individual
          Supplier Terms and Conditions for additional payment terms applicable
          to Member Benefits. To facilitate your Membership, you agree to
          provide MSG with true and correct payment information and agree that
          &nbsp;
          <b>
            MSG OR ITS THIRD-PARTY PAYMENT PROCESSOR(S) ARE AUTHORIZED TO CHARGE
            AT ALL TIMES DURING THE TERM THE AUTOMATIC AND RECURRING PAYMENT OF
            YOUR MEMBERSHIP FEES USING SUCH PAYMENT INFORMATION.
          </b>
        </p>
        <p className=" pt-2 pb-4">
          You may change the payment information used for payment of your
          Membership Fees by contacting MSG at the phone number listed in your
          Membership application or otherwise through the Member Portal. If you
          fail to pay any Membership Fees or other fees or charges contemplated
          by these Terms and Conditions on or before the stated due date
          thereof, you will be ineligible to receive any associated Membership
          Benefits, and MSG may terminate your Membership upon written notice to
          you.
        </p>

        <p className=" pt-2 pb-4">
          In the event you allow your Membership to lapse due to non-payment of
          Membership Fees, a reinstatement fee of $100 will be due to MSG before
          your Membership is renewed and before you may use any Membership
          Benefits.{" "}
        </p>
        <h3 className="text-white font-bold py-4 ">
          Membership Cancellation; Refunds
        </h3>
        <p className=" pt-2 pb-4">
          Except as otherwise provided in these Terms and Conditions, including
          without limitation the State-Specific Addendums hereto, you may cancel
          your Membership and receive a full refund on or before midnight on the
          third (3rd) business day after your enrollment or renewal date by
          providing written notice of such cancellation via certified mail,
          return receipt requested to:
        </p>
        <p className=" pt-2 pb-4">
          Vacabee <br />
          Attention: Cancellations <br />
          1001 Brickell Bay Drive
          <br /> Suite 2700-L3
          <br />
          Miami, Florida 33131
        </p>
        <p className=" pt-2 pb-4">
          or otherwise by submitting a cancellation request through your Member
          Portal. Cancellation requests postmarked or received after midnight of
          the third (3rd) business day after the Member's enrollment or renewal
          date will result in no refund. After expiration of the three (3)
          business day recission period, enrollment is final and Membership Fees
          are not refundable
        </p>
        <h3 className="text-white font-bold py-4 ">Provision of Information</h3>
        <p className=" pt-2 pb-4">
          Product and service information provided to Members is based on
          information received from Suppliers or other third parties. While MSG
          makes reasonable efforts to ensure this information is accurate and
          complete, MSG and its affiliates expressly disclaim any liability for
          inaccurate, incomplete, or misleading information.
        </p>
        <h3 className="text-white font-bold py-4 ">No Commercial Use</h3>
        <p className=" pt-2 pb-4">
          Membership Benefits, purchases, and transactions may not be used for
          any commercial purpose. Any unauthorized commercial use is grounds for
          immediate termination of your Membership without refund.
        </p>
        <h3 className="text-white font-bold py-4 ">Membership Purchases</h3>
        <p className=" pt-2 pb-4">
          Members may purchase products and services through the Program with a
          valid credit or debit card, and otherwise subject to the Supplier's
          payment terms, where applicable.
        </p>
        <h3 className="text-white font-bold py-4 ">LIMITATION OF LIABILITY</h3>
        <p className=" pt-2 pb-4">
          MSG SHALL NOT BE LIABLE FOR ANY LOSS, DAMAGE, DELAY, DEATH, OR INJRY
          TO PERSON OR PROPERTY ARISING FROM OR AS A RESULT OF THE ACTS,
          OMISSIONS, AND/OR REPRESENTATIONS (WHETHER ORAL OR WRITTEN) OF ANY
          SUPPLIER OR ANY OTHER THIRD PARTY, INCLUDING BUT NOT LIMITED TO
          SUPPLIERS OF TRAVEL PRODUCTS AND SERVICES. IN NO EVENT WILL MSG, ITS
          AFFILIATES, SUCCESSORS, ASSIGNS, OR SUPPLIERS BE LIABLE TO YOU FOR
          INDIRECT, SPECIAL, CONSEQUENTIAL, INCIDENTAL, EXEMPLARY, OR PUNITIVE
          DAMAGES, WHETHER ARISING IN CONTRACT, TORT, NEGLIGENCE, OR ANY OTHER
          CAUSE OF ACTION, AND REGARDLESS OF WHETHER MSG HAS BEEN NOTIFIED OF
          THE POSSIBILITY OF SUCH DAMAGES.{" "}
        </p>
        <h3 className="text-white font-bold py-4 ">Disclaimer of Warranties</h3>
        <p className=" pt-2 pb-4">
          The Program, Membership Benefits, and products and services available
          to you through your Membership are provided to you "as is." MSG makes
          no representation or warranty of any kind, express or implied,
          regarding the operation of the Program or Vacabee, the availability of
          Membership Benefits, the products and services available to you
          through your Membership, and/or the accuracy or completeness of any
          information, content, or materials MSG provides to you. To the fullest
          extent permitted by law, MSG disclaims all representations and
          warranties, including but not limited to any implied warranty of
          merchantability or fitness for a particular purpose, title, or
          non-infringement of the rights of third parties. Without limiting the
          generality of the foregoing, MSG makes no representation, warranty, or
          guarantee regarding (a) the availability of any products or services
          advertised by us, or (b) the results that may be obtained from using
          our products or services.
        </p>
        <h3 className="text-white font-bold py-4 ">
          Arbitration; Class Action Waiver
        </h3>
        <p className=" pt-2 pb-4">
          If not resolved through negotiation, any dispute between you and MSG
          or any of either party's affiliates arising under, out of, or in
          connection with or related to these Terms and Conditions or MSG's
          business must be submitted to binding arbitration under the authority
          of the Federal Arbitration Act and determined by arbitration
          administered by the American Arbitration Association pursuant to its
          then-current commercial arbitration rules and procedures. Any
          arbitration must be on an individual basis, and the parties to the
          arbitration and the arbitrator will have no authority or power to
          proceed with any claim as a class action or otherwise to join or
          consolidate any claim with any other claim or any other proceeding
          involving third parties. If a court determines that this limitation on
          joinder of or class action certification of claims is unenforceable,
          then this entire commitment to arbitration will become null and void
          and the parties thereto must submit all claims to the court(s) of
          competent jurisdiction. The arbitration must take place in the state
          and county where MSG's headquarters is located at the time of the
          dispute. The arbitrator must follow the law and not disregard the
          terms hereof. A judgment may be entered upon the arbitration award by
          any state or federal court of competent jurisdiction. The decision of
          the arbitrator will be final and binding on all parties to the
          dispute; however, the arbitrator may not under any circumstances: (a)
          assess punitive, exemplary, or consequential damages; or (b) make any
          award which extends, modifies, or suspends any lawful term of these
          Terms and Conditions or any reasonable standard of business
          performance that MSG sets. The arbitrator, and not a court, shall have
          exclusive authority to resolve any dispute of the enforceability of
          all or any part of this Section. In the event that any one or more
          provisions of this Section shall be or become invalid, illegal, or
          unenforceable in any respect, the validity, legality, and
          enforceability of the remaining provisions of this Section shall not
          be affected thereby.
        </p>
        <h3 className="text-white font-bold py-4 ">Governing Law</h3>
        <p className=" pt-2 pb-4">
          These Terms and Conditions shall be governed exclusively by the laws
          of the State of Florida, without regard to principles of conflict of
          laws.
        </p>
        <h3 className="text-white font-bold py-4 ">Attorney's Fees</h3>
        <p className=" pt-2 pb-4">
          In the event a Member initiates an action, suit, or proceeding at law
          or in equity (collectively, an <b>"Action"</b>) against MSG, or MSG
          initiates an Action against a Member, and MSG prevails in such Action,
          MSG shall be entitled to recover its costs and expenses incurred in
          such Action from the Member, including but not limited to reasonable
          attorneys' fees and court costs.
        </p>
        <h3 className="text-white font-bold py-4 ">
          Telephonic Communications and Agreement to be Contacted
        </h3>
        <h3 className="text-white underline py-4 ">
          Call Recording and Monitoring.
        </h3>
        <p className=" pt-2 pb-4">
          You acknowledge that telephone calls to or from MSG may be monitored
          or recorded, and you agree to such monitoring and/or recording.
        </p>
        <h3 className="text-white underline py-4 ">
          Providing Telephone Numbers and Other Contact Information.
        </h3>
        <p className=" pt-2 pb-4">
          You represent and warrant that any contact information provided to us,
          including but not limited to your name, mailing address, e-mail
          address, and residential, business, or mobile telephone number is true
          and correct. You are strictly prohibited from providing a telephone
          number to us in connection with your Membership unless you are the
          subscriber or owner of such telephone number. If we discover that any
          information you provide in connection with your Membership
          registration is false or inaccurate at any time, we may suspend or
          terminate your Membership in our sole discretion. You agree to
          immediately notify us of any change in your contact information,
          including your telephone numbers, by texting STOP to any automated
          text message from us, calling Customer Service at{" "}
          <a href="tel:+18774696366">+1 877 469 6366</a> or e-mailing us at{" "}
          <a href="mailto:support@vacabee.com">support@vacabee.com</a>
        </p>
        <h3 className="text-white underline py-4 ">
          Your Consent to Receive Automated Calls / Text Messages.
        </h3>
        <p className=" pt-2 pb-4">
          You acknowledge that by voluntarily providing your telephone number(s)
          in connection with your Membership enrollment, you expressly agree to
          receive prerecorded voice messages and/or autodialed calls and text
          messages (including by SMS, MMS, and any successor protocols or
          technologies) from us related to marketing, promotions, your
          Membership, any transaction, and/or your relationship with us. You
          acknowledge and agree that automated calls or text messages may be
          made to your telephone number(s) even if your telephone number(s) is
          registered on any state or federal Do Not Call List. You agree that we
          may obtain, and you expressly agree to be contacted at, any e-mail
          address, mailing address, or telephone number provided by you at any
          time or obtained through other lawful means, such as skip tracing,
          caller ID capture, or other means. You agree to receive automated
          calls and text messages from us, even if you cancel for Membership or
          terminate your relationship with us, unless you opt out (as provided
          below). You understand that You do not have to agree to receive
          automated promotional calls or text messages as a condition of
          purchasing any goods or services. To opt out from these calls or text
          messages, please see the Opting Out section below.
        </p>
        <h3 className="text-white underline py-4 ">Opting Out.</h3>
        <p className=" pt-2 pb-4">
          Your consent to receive automated calls and texts is completely
          voluntary. You may opt out at any time.
        </p>
        <p className=" pt-2 pb-4">
          To opt out of text messages, text STOP to any text message you
          receive, call Customer Service at +1 877 469 6366 or send an e-mail to
          support@vacabee.com and specify that you wish to opt out of automated
          text messages. You acknowledge and agree to accept a final text
          message confirming your opt out election. We may use different
          shortcodes for different messaging purposes, so texting STOP to one
          shortcode will not effectuate an opt out request for all shortcodes to
          which you are subscribed. If you would like to opt out of text
          messages from multiple shortcodes, text STOP to each shortcode to
          which you would like to opt out.
        </p>
        <p className=" pt-2 pb-4">
          To opt out of automated voice calls, you must (a) call
          <a href="tel:+18774696366">+1 877 469 6366</a>
          or send an e-mail to{" "}
          <a href="mailto:support@vacabee.com">support@vacabee.com</a> revoking
          your consent to receive automated calls; and (b) provide your full
          name, mailing address, Membership number, and the specific phone
          number(s) for which you wish to opt out of automated calls.{" "}
        </p>
        <p className=" pt-2 pb-4">
          It is your sole responsibility to notify us if you no longer wish to
          receive automated calls or text messages. You waive any rights to
          bring claims for unauthorized or undesired calls or text messages by
          failing to opt out immediately or by failing to follow these
          instructions. Please allow up to thirty (30) days to process any opt
          out request. Please note that if you opt out of automated calls or
          text messages, we reserve the right to make non-automated calls to
          you.
        </p>
        <h3 className="text-white underline py-4 ">Fees and Charges.</h3>
        <p className=" pt-2 pb-4">
          There is no fee to receive automated telephone calls or text messages
          from us. However, you may incur a charge for these calls or text
          messages from your telephone service provider, for which you will be
          solely responsible. Please check your telephone plan and contact your
          provider for details. You represent and warrant to us that you are
          authorized to incur such charges and acknowledge that we are not
          responsible for such charges.
        </p>
        <h3 className="text-white underline py-4 ">
          Your Indemnification Obligations.
        </h3>
        <p className=" pt-2 pb-4">
          You agree to indemnify, defend, and hold us harmless from and against
          any losses, damages, fines, fees, liabilities, costs, or expenses
          (including reasonable attorneys' fees) arising from or related to any
          privacy, tort, or other claims, including claims under the Federal
          Telephone Consumer Protection Act or its state law equivalents, and
          including claims relating to your voluntary provision of a telephone
          number(s) that is not owned by you and/or your failure to notify us of
          any changes in your contact information, including telephone
          number(s). We shall have the exclusive right to select legal counsel
          of our choosing to defend us in any and all such claims.
        </p>
        <h3 className="text-white underline py-4 ">Release.</h3>
        <p className=" pt-2 pb-4">
          In consideration of the Membership Benefits and the services provided
          by MSG, you hereby release MSG from any and all claims, actions,
          causes of action, lawsuits, damages, losses, liabilities, costs, or
          expenses resulting from, arising out of, or related to telephone calls
          or text messages, including without limitation, any claims, causes of
          action, or lawsuits based on any alleged violations of law, including
          without limitation the Telephone Consumer Protection Act, Truth in
          Caller ID Act, Telemarketing Sales Rule, Fair Debt Collection
          Practices Act, or any equivalent state or local acts or statutes, any
          federal or state tort or consumer protection laws.
        </p>
        <h3 className="text-white font-bold py-4 ">
          Travel Sanctions and Regulations
        </h3>
        <p className=" pt-2 pb-4">
          The United States Department of the Treasury, through its Office of
          Foreign Assets Control (<b>"OFAC"</b>), has issued comprehensive
          sanctions against various countries, currently and specifically: Cuba,
          Russia, Ukraine, Iran, North Korea, and Syria. Additionally, we are
          prohibited from doing business with anyone who is identified on OFAC's
          Specially Designated Nationals and Blocked Persons List (<b>"SDN"</b>)
          and/or any other similar lists published by OFAC (collectively, the{" "}
          <b>"OFAC Lists"</b>).
        </p>
        <p className=" pt-2 pb-4">
          These sanctions and the OFAC Lists limit the ability for MSG, its
          affiliates, Suppliers, vendors, and related companies to conduct
          business with these countries and their citizens, and any individuals
          identified on the OFAC Lists.
        </p>
        <p className=" pt-2 pb-4">
          For this reason, we will be unable to accept your Membership
          enrollment or purchases online, over the phone, or via any other
          source unless you can satisfy the following conditions:
        </p>
        <ul className="list-decimal pl-6">
          <li>You are a citizen in a non-sanctioned country;</li>
          <li>
            You provide proof of residency in a non-sanctioned country AND proof
            that you are funding your purchase, including but not limited to all
            Membership Fees, through a bank or financial institution associated
            with a non-sanctioned country; and
          </li>
          <li>
            You are not named on any economic or trade sanction lists, including
            but not limited to the OFAC Lists.
          </li>
        </ul>
        <p className=" pt-2 pb-4">
          In the event we need to verify the above information, you agree to
          provide us with the information necessary to verify that we are not
          prohibited from providing products and services to you. If you fail or
          refuse to do so, we will be unable to provide products or services to
          you.
        </p>
        <h3 className="text-white font-bold py-4 ">Modification</h3>
        <p className=" pt-2 pb-4">
          We may modify these Terms and Conditions in our sole discretion and
          without prior notice to you. By purchasing products and services
          through the Program, Member acknowledges and agrees to be bound by any
          posted revisions to these Terms and Conditions.
        </p>
        <h3 className="text-white font-bold py-4 ">Severability</h3>
        <p className=" pt-2 pb-4">
          If any provision of these Terms and Conditions is invalid, illegal, or
          unenforceable under applicable law, such invalidity, illegality, or
          unenforceability shall not affect the validity of any other provision
          hereof.
        </p>
        <h3 className="text-white font-bold py-4 ">Assignment; Transfer</h3>
        <p className=" pt-2 pb-4">
          You may not assign or transfer your Membership, Membership Benefits,
          or these Terms and Conditions to any third-party without our prior
          written consent, except as may otherwise be authorized under the
          Travel Benefits Terms and Conditions, and any attempted assignment or
          transfer by you in violation of this Section shall be null and void.
        </p>

        <div className="termAndCond--state bg-slate-50/10">
          <h1>VACABEE</h1>
          <h2>MEMBERSHIP TERMS AND CONDITIONS</h2>
          <br />
          <h3 className="text-white underline py-4 ">Colorado Residents</h3>
          <h3 className="text-white font-bold py-4 ">
            PURCHASER'S RIGHT TO CANCEL
          </h3>
          <p className="font-bold pt-2 pb-4">
            THE PURCHASER MAY CANCEL THIS CONTRACT FOR ANY REASON AT ANY TIME
            PRIOR TO THE CLOSE OF BUSINESS ON THE NEXT BUSINESS DAY FOLLOWING
            THE DAY THE PURCHASER SIGNS THE MEMBERSHIP CONTRACT BY DELIVERING OR
            MAILING TO MSG WRITTEN NOTICE OF CANCELLATION. NOTICE OF
            CANCELLATION, IF SENT BY MAIL, IS DEEMED TO BE GIVEN AS OF THE DATE
            THE MAILED NOTICE WAS POSTMARKED.
          </p>
          <h3 className="text-white underline py-4 ">Connecticut Residents</h3>
          <p className="font-bold pt-2 pb-4">
            YOU, THE BUYER, MAY CANCEL THIS TRANSACTION AT ANY TIME PRIOR TO
            MIDNIGHT OF THE THIRD BUSINESS DAY AFTER THE DATE OF THIS
            TRANSACTION. PLEASE SEE THE NOTICE OF CANCELLATION FORM BELOW FOR AN
            EXPLANATION OF THIS RIGHT.
          </p>
          <h3 className="text-white font-bold py-4 ">
            NOTICE OF CANCELLATION:
          </h3>
          <p className="font-bold pt-2 pb-4">
            YOU MAY CANCEL THIS TRANSACTION, WITHOUT ANY PENALTY OR OBLIGATION,
            WITHIN THREE BUSINESS DAYS FROM YOUR MEMBERSHIP ENROLLMENT OR
            RENEWAL DATE, AS APPLICABLE. IF YOU CANCEL, ANY PAYMENTS MADE BY YOU
            UNDER THE CONTRACT WILL BE RETURNED WIHTIN TEN BUSINESS DAYS
            FOLLOWING RECEIPT BY MSG OF YOUR CANCELLATION NOTICE. TO CANCEL THIS
            TRANSACTION, MAIL OR DELIVER A SIGNED AND DATED COPY OF THIS
            CANCELLATION NOTICE OR ANY OTHER WRITTEN NOTICE, OR SEND A TELEGRAM
            TO:
          </p>
          <p className="font-bold pt-2 pb-4">
            VACABEE
            <br />
            ATTENTION: CANCELLATIONS
            <br />
            1001 BRICKELL BAY DRIVE
            <br />
            SUITE 2700-L3
            <br />
            MIAMI, FLORIDA 33131
          </p>
          <p className="font-bold pt-2 pb-4">
            NOT LATER THAN MIDNIGHT OF THE THIRD BUSINESS DAY AFTER YOUR
            MEMBERSHIP ENROLLMENT OR RENEWAL DATE.
          </p>
          <p className="font-bold pt-2 pb-4">
            I HEREBY CANCEL THIS TRANSACTION
          </p>
          <div className="termsAndCond--signature flex justify-between pt-6 py-4 flex-wrap">
            <div>
              <p>_____________________________[SINGATURE]</p>
            </div>
            <div>
              <p>_____________________________ [DATE]</p>
            </div>
          </div>
          <h3 className="text-white underline py-4 ">Florida Residents</h3>
          <p className="font-bold pt-2 pb-4">
            MSG is registered with the State of Florida as a Seller of Travel
            under Registration No. ST44587.
          </p>
          <h3 className="text-white underline py-4 ">CANCELLATION POLICY</h3>

          <p className="font-bold pt-2 pb-4">
            YOU MAY CANCEL THIS CONTRACT WITHOUT ANY PENALTY OR OBLIGATION
            WITHIN 30 DAYS FROM THE DATE OF PURCHASE OR RECEIPT OF THE VACATION
            CERTIFICATE, WHICHEVER OCCURS LATER.
          </p>
          <p className="font-bold pt-2 pb-4">
            YOU MAY ALSO CANCEL THIS CONTRACT IF ACCOMODATIONS OR FACILITIES ARE
            NOT AVAILABLE PURSUANT TO A REQUEST FOR USE AS PROVIDED IN THE
            CONTRACT.
          </p>
          <p className="font-bold pt-2 pb-4">
            TO CANCEL THIS AGREEMENT, A SIGNED AND DATED COPY OF A STATEMENT
            THAT YOU ARE CANCELING THE AGREEMENT SHOULD BE MAILED AND
            POSTMARKED, OR DELIVERED TO:
          </p>
          <p className="font-bold pt-2 pb-4">
            VACABEE
            <br />
            ATTENTION: CANCELLATIONS
            <br />
            1001 BRICKELL BAY DRIVE
            <br />
            SUITE 2700-L3
            <br />
            MIAMI, FLORIDA 33131
          </p>
          <p className="font-bold pt-2 pb-4">
            NO LATER THAN MIDNIGHT OF THE THIRTIETH DAY AFTER THE DATE OF
            PURCHASE OR RECEIPT OF THE VACATION CERTIFICATE, AS APPLICABLE.
          </p>
          <h3 className="text-white underline py-4 ">Iowa Residents</h3>
          <p className="font-bold pt-2 pb-4">
            You, the buyer, may cancel this transaction at any time prior to
            midnight of the third business day after the date of the
            transaction. See the notice of cancellation for below for an
            explanation of this cancellation right.
          </p>
          <h3 className="text-white font-bold py-4 ">
            NOTICE OF CANCELLATION:
          </h3>
          <p className="font-bold pt-2 pb-4">
            You may cancel this transaction, without any penalty or obligation,
            within three business days from the date of your membership
            enrollment or renewal, as applicable. If you cancel, any payments
            made by you under the Membership Terms and Conditions will be
            returned within ten business days following receipt by MSG of your
            cancellation notice. To cancel this transaction, mail or deliver a
            signed and dated copy of this cancellation notice or any other
            written notice, or send a telegram, to
          </p>
          <p className="font-bold pt-2 pb-4">
            VACABEE
            <br />
            ATTENTION: CANCELLATIONS
            <br />
            1001 BRICKELL BAY DRIVE
            <br />
            SUITE 2700-L3
            <br />
            MIAMI, FLORIDA 33131
          </p>
          <p className="font-bold pt-2 pb-4">
            not later than midnight of the third business day after the date of
            your membership enrollment or renewal, as applicable.
            <br />I hereby cancel this transaction.
          </p>
          <div className="termsAndCond--signature flex justify-between pt-6 py-4 flex-wrap">
            <div>
              <p>_____________________________[SINGATURE]</p>
            </div>
            <div>
              <p>_____________________________ [DATE]</p>
            </div>
          </div>
          <h3 className="text-white underline py-4 ">Maryland Residents</h3>
          <p className="font-bold pt-2 pb-4">
            You may cancel this contract without penalty or obligation within 10
            days from the date of your membership enrollment or renewal. If you
            decide to cancel this contract, you must provide notice of the
            cancellation in writing to MSG at
          </p>
          <p className="font-bold pt-2 pb-4">
            VACABEE
            <br />
            ATTENTION: CANCELLATIONS
            <br />
            1001 BRICKELL BAY DRIVE
            <br />
            SUITE 2700-L3
            <br />
            MIAMI, FLORIDA 33131
          </p>
          <p className="font-bold pt-2 pb-4">
            Any attempt to obtain a waiver of your cancellation rights is
            unlawful. Cancellation entitles you to a refund of all moneys within
            15 business days after receipt of notice of cancellation.
          </p>
          <h3 className="text-white underline py-4 ">Wisconsin Residents</h3>
          <h3 className="text-white underline py-4 ">
            CANCELLATION AND REFUNDS
          </h3>
          <p className="pt-2 pb-4">
            RIGHT TO CANCEL. You are permitted to cancel this contract until
            midnight of the 3rd day after the date on which you signed the
            contract. If within this time period you decide you want to cancel
            this contract, you may do so by notifying MSG by any writing mailed
            or delivered at the address shown in these Terms and Conditions
            within the previously described time period. If you do so cancel,
            any payments made by you will be refunded within 20 days after
            notice of cancellation is delivered, and any evidence of any
            indebtedness executed by you will be canceled by MSG and
            arrangements will be made to relieve you of any further obligation
            to pay the same.
          </p>

          <hr />
          <br/>
          <h3 className="text-center text-white">MSG SOLUTIONS USA, LLC is registered with the State of Florida as a Seller of Travel. Registration No. ST44587.
</h3>
        </div>
        <h3 className="text-white text-center font-bold underline pt-6 ">
          MEMBERSHIP FEE STATEMENT{" "}
        </h3>
        <h3 className="text-white text-center font-bold  py-4 ">
          Updated as of July 1, 2024
        </h3>

        <div className="relative overflow-x-auto">
          <table className="w-full text-sm text-left border-b border-gray-600  text-gray-100 ">
            <thead className="text-xs text-gray-700 uppercase   bg-gray-50 ">
              <tr className="border border-gray-600">
                <th
                  rowSpan={3}
                  scope="col"
                  className="px-6 text-center py-4 row-span-2"
                >
                  MEMBERSHIP TIER
                </th>
              </tr>
              <th
                colSpan={3}
                className="text-center py-2  border border-gray-800  "
              >
                MEMBERSHIP FEES
              </th>
              <tr className="row-span-2">
                {/* <th
                  scope="col"
                  className="px-6 text-center py-4  border-slate-500 border"
                >
                  Tier 1 - Pre-Launch Phase
                </th>
                <th
                  scope="col"
                  className="px-6 text-center py-4  border-slate-500 border"
                >
                  Tier 2 - Launch Phase
                </th> */}
                <th
                  scope="col"
                  className="px-6 text-center py-4  border-slate-500 border"
                >
                   Public Retail Phase
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className=" bg-gray-700 ">
                <th
                  scope="row"
                  className="px-6 py-4 text-center font-bold text-white whitespace-wrap "
                >
                  Standard Membership
                </th>
                {/* <td className="px-6 py-4 border-gray-600 border">
                  - $470 due at initial enrollment <br /> - Renews annually at
                  $99 per year after initial enrollment date
                </td>
                <td className="px-6 py-4 border-gray-600 border">
                  - $670 due at initial enrollment <br /> - Renews annually at
                  $99 per year after initial enrollment date
                </td> */}
                <td className="px-6 py-4 border-gray-600 border text-center">
                  - $3,290 due at initial enrollment <br /> - Renews monthly at
                  $9.95 per month after initial enrollment date
                </td>
              </tr>
              <tr className=" border-gray-600 border bg-gray-800 ">
                <th
                  scope="row"
                  className="px-6 py-4 font-bold text-center  whitespace-wrap text-white"
                >
                  Premium Membership
                </th>
                {/* <td className="px-6 py-4 border-gray-600 border">
                  - $790 due at initial enrollment
                  <br />- Renews annually at $99 per year after initial
                  enrollment date
                </td>
                <td className="px-6 py-4 border-gray-600 border">
                  - $1,290 due at initial enrollment
                  <br />- Renews annually at $99 per year after initial
                  enrollment date
                </td> */}
                <td className="px-6 py-4 border-gray-600 border text-center">
                  - $4,990 due at initial enrollment
                  <br />- Renews monthly at $14.95 per month after initial
                  enrollment date
                </td>
              </tr>
            </tbody>
          </table>
          <p className="text-xs text-center p-1">
            Tier 1 and Tier 2 pricing will be available only to the first 10,000
            members to enroll in the Program
          </p>
        </div>
      </div>
    </div>
  );
}
