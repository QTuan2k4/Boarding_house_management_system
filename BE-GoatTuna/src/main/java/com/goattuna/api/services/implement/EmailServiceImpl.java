/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  jakarta.mail.MessagingException
 *  jakarta.mail.internet.MimeMessage
 *  lombok.Generated
 *  org.springframework.beans.factory.annotation.Value
 *  org.springframework.mail.javamail.JavaMailSender
 *  org.springframework.mail.javamail.MimeMessageHelper
 *  org.springframework.stereotype.Service
 *  org.thymeleaf.context.Context
 *  org.thymeleaf.context.IContext
 *  org.thymeleaf.spring6.SpringTemplateEngine
 *  com.goattuna.api.enums.ErrorCode
 *  com.goattuna.api.exceptions.AppException
 */
package com.goattuna.api.services.implement;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import lombok.Generated;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.thymeleaf.context.Context;
import org.thymeleaf.context.IContext;
import org.thymeleaf.spring6.SpringTemplateEngine;
import com.goattuna.api.enums.ErrorCode;
import com.goattuna.api.exceptions.AppException;
import com.goattuna.api.services.EmailService;
import com.goattuna.api.services.OtpService;

@Service
public class EmailServiceImpl
implements EmailService {
    private final JavaMailSender javaMailSender;
    private final OtpService otpService;
    private final SpringTemplateEngine springTemplateEngine;
    @Value(value="${USERNAME_GOOGLE}")
    private String fromEmail;
    public static final String TITLE_SUBJECT_EMAIL = "Verification code notification";

    @Override
    public boolean sendOtpByEmail(String email) {
        String otp = this.otpService.generateOtp(email);
        try {
            Context context = new Context();
            context.setVariable("otp", otp);
            MimeMessage message = this.javaMailSender.createMimeMessage();
            MimeMessageHelper mimeMessageHelper = new MimeMessageHelper(message, true, "UTF-8");
            mimeMessageHelper.setFrom(this.fromEmail);
            mimeMessageHelper.setTo(email);
            mimeMessageHelper.setSubject(TITLE_SUBJECT_EMAIL);
            String htmlContent = this.springTemplateEngine.process("EmailTemplate", (IContext)context);
            mimeMessageHelper.setText(htmlContent, true);
            this.javaMailSender.send(message);
            return true;
        }
        catch (MessagingException e) {
            throw new AppException(ErrorCode.MAIL_SEND_FAILED);
        }
    }

    @Override
    public void sendEmail(String to, String subject, String body) {
        try {
            MimeMessage message = this.javaMailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(this.fromEmail);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(body, true);
            this.javaMailSender.send(message);
        } catch (MessagingException e) {
            System.err.println("Failed to send email to " + to + ": " + e.getMessage());
        }
    }

    @Generated
    public EmailServiceImpl(JavaMailSender javaMailSender, OtpService otpService, SpringTemplateEngine springTemplateEngine) {
        this.javaMailSender = javaMailSender;
        this.otpService = otpService;
        this.springTemplateEngine = springTemplateEngine;
    }
}
